#!/bin/sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
BABEL_FILE="${TMPDIR:-/tmp}/milshed-babel-standalone-7.26.10.min.js"
JSC="/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"
ASSET_VERSION="ios6-data-r7"

mkdir -p "$ROOT/vendor"
curl -L --fail --silent --show-error \
    https://unpkg.com/@babel/standalone@7.26.10/babel.min.js \
    -o "$BABEL_FILE"
curl -L --fail --silent --show-error \
    https://cdn.jsdelivr.net/npm/core-js@2.6.12/client/shim.min.js \
    -o "$ROOT/vendor/core-js-2.6.12.min.js"
curl -L --fail --silent --show-error \
    https://unpkg.com/tailwindcss@1.9.6/dist/tailwind.min.css \
    -o "$ROOT/vendor/tailwind-1.9.6.min.css"
curl -L --fail --silent --show-error \
    https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js \
    -o "$ROOT/vendor/qrcodejs-1.0.0.min.js"
curl -L --fail --silent --show-error \
    https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js \
    -o "$ROOT/vendor/xlsx-0.18.5.min.js"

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
var chunkSize = 600;
var chunkCount = Math.ceil(legacyProducts.length / chunkSize);
var loader = "window.productData = [];\n";
for (var chunkIndex = 0; chunkIndex < chunkCount; chunkIndex++) {
    var chunkNumber = ("0" + (chunkIndex + 1)).slice(-2);
    var chunkName = "data-legacy-" + chunkNumber + ".js";
    var chunkProducts = legacyProducts.slice(chunkIndex * chunkSize, (chunkIndex + 1) * chunkSize);
    var chunkSource = "window.productData = (window.productData || []).concat(" + JSON.stringify(chunkProducts) + ");";
    writeFile(chunkName, chunkSource);
    loader += "document.write(\"<script src=\\\"" + chunkName + "?v=ios6-data-r7\\\"></script>\");\n";
}
writeFile("data-legacy.js", loader);
print("Built iOS 6 app and " + chunkCount + " product-data chunks");
'