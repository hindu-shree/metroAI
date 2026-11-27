# -*- coding: utf-8 -*-
import os
import csv
import openpyxl
from docx import Document
import requests

test_dir = r"C:\Users\madhu\Downloads\metroAI\test_ingestion_files"
os.makedirs(test_dir, exist_ok=True)

# 1. Create XLSX file
wb = openpyxl.Workbook()
ws1 = wb.active
ws1.title = "Rolling_Stock_Inspection"
ws1.append(["Train_ID", "Coach_No", "Bogie_Pressure_Bar", "Pantograph_Status", "HVAC_Temp_C", "Inspection_Date", "Inspector_Notes"])
ws1.append(["TR-101", "C-01", 8.2, "Normal", 22.4, "2026-11-01", "Wheel flange lubrication completed."])
ws1.append(["TR-102", "C-03", 7.9, "Minor Carbon Wear", 23.1, "2026-11-02", "Carbon strip replacement scheduled at 40,000 km."])
ws1.append(["TR-103", "C-02", 8.4, "Normal", 21.8, "2026-11-03", "Brake pad thickness verified at 14mm."])

ws2 = wb.create_sheet("Substation_Readings")
ws2.append(["Substation_ID", "Voltage_kV", "Current_A", "Transformer_Oil_Level", "Status"])
ws2.append(["TSS-KALOOR", 25.1, 420, "Optimal", "Online"])
ws2.append(["TSS-EDAPALLY", 24.8, 390, "Optimal", "Online"])

xlsx_path = os.path.join(test_dir, "Metro_Fleet_Inspection_Schedule.xlsx")
wb.save(xlsx_path)
print("Created XLSX:", xlsx_path)

# 2. Create CSV file
csv_path = os.path.join(test_dir, "Station_Escalator_Incident_Log.csv")
with open(csv_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["Incident_ID", "Station_Name", "Equipment_ID", "Failure_Mode", "Downtime_Min", "Root_Cause", "Action_Taken"])
    writer.writerow(["INC-ESC-01", "MG Road", "ESC-MGR-02", "Comb Plate Switch Trip", 42, "Foreign object obstruction", "Object cleared, comb plate realigned"])
    writer.writerow(["INC-ESC-02", "Aluva", "ESC-ALV-01", "Handrail Drive Slip", 30, "Tension chain elongation", "Drive belt adjusted and retensioned"])
    writer.writerow(["INC-ESC-03", "Kaloor", "ESC-KLR-04", "Emergency Stop Actuation", 15, "Passenger accidental button press", "System inspected and reset by supervisor"])
print("Created CSV:", csv_path)

# 3. Create EML file
eml_path = os.path.join(test_dir, "Urgent_Safety_Notice_Track_Inspection.eml")
eml_content = """From: chief.safety.officer@metro.gov.in
To: station.controllers.all@metro.gov.in
Cc: occ.director@metro.gov.in
Subject: Urgent Safety Notice - Monsoon Speed Restrictions on Viaduct Section B
Date: Thu, 05 Nov 2026 14:30:00 +0530
MIME-Version: 1.0
Content-Type: text/plain; charset="utf-8"

OPERATIONAL SAFETY ADVISORY - MONSOON TRACK RESTRICTIONS

To: All Line Controllers, Station Managers, and Train Operators
Ref: SAFETY-ADV-2026-08

Due to continuous heavy precipitation, the following emergency speed restrictions are effective immediately:
1. Maximum operating speed between Kaloor and Edapally curves is restricted to 45 km/h.
2. Train drivers must maintain visual vigilance for catenary sway on elevated viaduct spans.
3. Traction sub-stations must report hourly sump-pump water level telemetry to OCC.
4. Any automated wheel-slip indications must be logged immediately.

By Order,
Chief Safety Officer, Metro Rail Operations
"""
with open(eml_path, "w", encoding="utf-8") as f:
    f.write(eml_content)
print("Created EML:", eml_path)

# 4. Create Malayalam Bilingual Document (.txt)
ml_path = os.path.join(test_dir, "Malayalam_Station_Safety_Guidelines.txt")
ml_content = """മെട്രോ സ്റ്റേഷൻ സുരക്ഷാ മാർഗ്ഗനിർദ്ദേശങ്ങൾ (Metro Station Safety Guidelines)
വിഭാഗം: സുരക്ഷയും പ്രവർത്തനങ്ങളും (Safety & Operations)

പ്രധാന നിർദ്ദേശങ്ങൾ:
1. പ്ലാറ്റ്‌ഫോം സ്‌ക്രീൻ ഡോറുകൾ (Platform Screen Doors - PSD) കൃത്യമായി അടഞ്ഞിട്ടുണ്ടെന്ന് ഉറപ്പുവരുത്തുക.
2. ട്രാക്കിൽ എന്തെങ്കിലും തടസ്സങ്ങൾ കണ്ടാൽ ഉടൻ തന്നെ എമർജൻസി സ്റ്റോപ്പ് പ്ലഞ്ചർ (ESP) അമർത്തുക.
3. ലിഫ്റ്റുകളിലും എസ്കലേറ്ററുകളിലും യാത്രക്കാരുടെ സുരക്ഷ ഉറപ്പാക്കാൻ നിരന്തരമായ നിരീക്ഷണം നടത്തുക.
4. ട്രാക്ഷൻ പവർ കട്ട് ഉണ്ടായാൽ ഉടൻ തന്നെ ഒ.സി.സി (Operations Control Center) യുമായി ബന്ധപ്പെടുക.

അടിയന്തര കോൺടാക്റ്റ്:
- OCC ചീഫ് കൺട്രോളർ: 0484-2845600
- സ്റ്റേഷൻ സെക്യൂരിറ്റി കൺട്രോൾ: 0484-2845611
"""
with open(ml_path, "w", encoding="utf-8") as f:
    f.write(ml_content)
print("Created Malayalam TXT:", ml_path)

# 5. Create DOCX Document
docx_path = os.path.join(test_dir, "Brake_System_Overhaul_Manual.docx")
doc = Document()
doc.add_heading("Standard Operating Procedure - Pneumatic Brake Caliper Overhaul", level=1)
doc.add_paragraph("Department: Rolling Stock & Mechanical Engineering")
doc.add_paragraph("Version: 2.1 | Applicable Fleet: 3-Car Alstom Trainsets")
doc.add_paragraph("This manual dictates the step-by-step disassembly, ultrasonic cleaning, seal replacement, and pressure calibration for secondary pneumatic braking systems on passenger coaches.")
table = doc.add_table(rows=1, cols=3)
hdr = table.rows[0].cells
hdr[0].text = "Step No."
hdr[1].text = "Maintenance Action"
hdr[2].text = "Required Torque / Pressure"
row1 = table.add_row().cells
row1[0].text = "1"
row1[1].text = "Drain main air reservoir to 0 bar"
row1[2].text = "Verify gauge reads 0.0 kPa"
row2 = table.add_row().cells
row2[0].text = "2"
row2[1].text = "Tighten caliper mounting bolts"
row2[2].text = "240 Nm torque"
doc.save(docx_path)
print("Created DOCX:", docx_path)

print("\nAll test documents created successfully in:", test_dir)
