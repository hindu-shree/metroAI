# -*- coding: utf-8 -*-
import os
import requests

test_dir = r"C:\Users\madhu\Downloads\metroAI\test_ingestion_files"
files_to_upload = [
    "Turnout_Switch_Signaling_SOP.pdf",
    "Brake_System_Overhaul_Manual.docx",
    "Malayalam_Station_Safety_Guidelines.txt",
    "Metro_Fleet_Inspection_Schedule.xlsx",
    "Station_Escalator_Incident_Log.csv",
    "Urgent_Safety_Notice_Track_Inspection.eml"
]

print("1. Testing BATCH UPLOAD with 6 multi-format documents...")
multipart_files = []
for fn in files_to_upload:
    fp = os.path.join(test_dir, fn)
    multipart_files.append(("files", (fn, open(fp, "rb"), "application/octet-stream")))

res = requests.post(
    "http://127.0.0.1:8000/api/documents/upload-batch",
    files=multipart_files,
    data={"department": "Engineering"}
)
print("Batch Upload Status Code:", res.status_code)
batch_data = res.json()
print(f"Total: {batch_data['total']}, Processed: {batch_data['processed_count']}, Duplicates: {batch_data['duplicate_count']}, Failed: {batch_data['failed_count']}")
for r in batch_data["results"]:
    print(f"  -> {r['filename']}: status={r['status']}, category={r.get('category')}, lang={r.get('language')}")

print("\n2. Testing DUPLICATE PREVENTION by attempting to re-upload the same files...")
multipart_files2 = []
for fn in files_to_upload[:2]:
    fp = os.path.join(test_dir, fn)
    multipart_files2.append(("files", (fn, open(fp, "rb"), "application/octet-stream")))

res2 = requests.post(
    "http://127.0.0.1:8000/api/documents/upload-batch",
    files=multipart_files2,
    data={"department": "Engineering"}
)
batch_data2 = res2.json()
print("Re-upload Response:", batch_data2)
print(f"Duplicates blocked: {batch_data2['duplicate_count']} out of {batch_data2['total']}")

print("\n3. Testing DOCUMENT REPOSITORY QUERY with filters...")
list_res = requests.get("http://127.0.0.1:8000/api/documents?file_type=xlsx")
print(f"Filter file_type=xlsx: {list_res.json()['total']} document(s) found.")

list_res2 = requests.get("http://127.0.0.1:8000/api/documents?category=Email")
print(f"Filter category=Email: {list_res2.json()['total']} document(s) found.")

list_res3 = requests.get("http://127.0.0.1:8000/api/documents?language=mixed")
print(f"Filter language=mixed (Malayalam/Bilingual): {list_res3.json()['total']} document(s) found.")
