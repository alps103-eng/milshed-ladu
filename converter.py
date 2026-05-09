import csv
import json
import os

# Use the specific adress_new.csv file if present, otherwise fall back to the first CSV
csv_files = [f for f in os.listdir('.') if f.endswith('.csv')]
input_file = 'adress_new.csv' if 'adress_new.csv' in csv_files else (csv_files[0] if csv_files else None)

if not input_file:
    print("❌ Error: No CSV file found in this folder!")
else:
    products = []
    
    print(f"Reading {input_file}...")
    
    with open(input_file, mode='r', encoding='utf-8-sig') as f:
        reader = csv.DictReader(f)
        for row in reader:
            stock_location = row.get('Stock Location', '') or row.get('Location', '')
            products.append({
                "Product ID": row.get('Product ID', ''),
                "Tootekood": row.get('Tootekood', ''),
                "Nimi": row.get('Nimi', ''),
                "EAN13": row.get('EAN13', '').replace('0.0', ''),
                "Location": stock_location,
                "Stock Location": stock_location,
                "_rawRow": row
            })
            
    with open('data.js', 'w', encoding='utf-8') as f:
        f.write('const productData = ' + json.dumps(products, ensure_ascii=False, indent=2) + ';')
    
    print(f"✅ Created data.js from {input_file}!")