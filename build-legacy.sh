#!/bin/sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
BABEL_FILE="${TMPDIR:-/tmp}/milshed-babel-standalone-7.26.10.min.js"
JSC="/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"

curl -L --fail --silent --show-error \
    https://unpkg.com/@babel/standalone@7.26.10/babel.min.js \
    -o "$BABEL_FILE"

cd "$ROOT"
"$JSC" -e '
var console = { debug: function () {}, info: function () {}, log: print, warn: print, error: print };
load("'"$BABEL_FILE"'");
var result = Babel.transform(readFile("app.js"), {
    presets: [["env", { targets: { ios: "6" }, modules: false }]]
});
writeFile("app-legacy.js", result.code);
load("data.js");
var legacyProducts = productData.map(function (product) {
    return {
        "Product ID": product["Product ID"],
        "Tootekood": product.Tootekood,
        "Nimi": product.Nimi,
        "EAN13": product.EAN13,
        "Location": product.Location,
        "Stock Location": product["Stock Location"]
    };
});
writeFile("data-legacy.js", "var productData = " + JSON.stringify(legacyProducts) + ";");
print("Built iOS 6 app and reduced product data");
'