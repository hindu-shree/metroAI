# -*- coding: utf-8 -*-
import os
import sys

sys.path.insert(0, r"C:\Users\madhu\Downloads\metroAI\backend")
import parser

test_dir = r"C:\Users\madhu\Downloads\metroAI\test_ingestion_files"
for fn in os.listdir(test_dir):
    fp = os.path.join(test_dir, fn)
    ext = fn.split('.')[-1].lower()
    res = parser.extract_text_from_file(fp, ext)
    cat = parser.detect_category(fn, res["full_text"])
    h = parser.compute_file_hash(fp)
    print(f"File: {fn}")
    print(f"  Format: {ext.upper()} | Status: {res['status']} | Lang: {res['language']} | Category: {cat}")
    print(f"  Pages: {res['page_count']} | Words: {res['word_count']} | Hash: {h[:12]}...")
    if res.get("metadata"):
        print(f"  Metadata: {res['metadata']}")
    print("-" * 50)
