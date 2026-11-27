import os
import json
from database import get_db_connection, init_db
from auth import hash_password
from parser import chunk_document
from nlp_engine import generate_document_summary

SAMPLE_DOCS = [
    {
        "title": "SOP-SAF-014: Metro Passenger Evacuation & Emergency Tunnel Protocol",
        "filename": "SOP-SAF-014_Tunnel_Evacuation_v3.pdf",
        "file_type": "pdf",
        "department": "Safety & Security",
        "category": "Safety Protocol",
        "version": "3.1",
        "uploaded_by": "Safety Director",
        "raw_text": """
[Page 1]
METRO RAIL SAFETY & OPERATIONS DIRECTIVE: SOP-SAF-014
TITLE: PASSENGER EVACUATION AND EMERGENCY TUNNEL PROTOCOL
REVISION: 3.1 | DEPARTMENT: SAFETY & SECURITY | CLASSIFICATION: MANDATORY

1. OVERVIEW AND OBJECTIVE
This Standard Operating Procedure defines the mandatory emergency actions required during train stalls, tunnel smoke detection, power grid outages, or structural seismic events within metro tunnel segments. The overriding objective is the rapid, calm, and zero-casualty egress of all passengers to safe zones or cross-passage egress doors within 15 minutes of an incident declaration.

2. EMERGENCY DECLARATION AND OCC COORDINATION
Upon receipt of a non-resettable traction trip or visual smoke confirmation inside any underground tunnel section, the Train Operator must immediately notify the Operations Control Center (OCC). The Chief Controller shall immediately:
- Cut 750V DC third-rail traction power to the affected block and adjacent interlocking sectors.
- Confirm confirmation of Third-Rail Traction Power De-energization with the SCADA power supervisor before permitting passenger egress.
- Activate the Tunnel Emergency Ventilation System (TEVS) in single-direction push-pull smoke extraction mode, blowing clean air toward passenger escape routes.
- Instruct Station Controllers at adjacent stations to deploy emergency platform response teams with portable defibrillators and high-intensity LED searchlights.

[Page 2]
3. PASSENGER DETRAINMENT PROCEDURES
Detrainment shall strictly follow the walkway-facing cab doors or designated side emergency detrainment ramps:
- Train Operator must make clear bilingual public address announcements (English and Local Language) assuring passengers that traction power is isolated.
- Operator shall manually release cab end-door interlocks and deploy the telescopic aluminum egress ladder.
- Passengers must be guided along the illuminated side tunnel evacuation walkway (minimum 800mm clear width).
- Running, overtaking, and the carriage of heavy luggage are strictly forbidden. Handheld emergency lights must be spaced every 10 meters along the egress tunnel.

4. MANDATORY AUDIT AND COMPLIANCE DEADLINES
- All train crew must participate in bi-monthly full-scale tunnel evacuation drills.
- Emergency tunnel lighting battery backup systems must be tested every 15 days with minimum 90-minute operational duration.
- Annual comprehensive safety certification audit by the Commissioner of Metro Railway Safety (CMRS) is scheduled before 15th December 2026.
        """
    },
    {
        "title": "SOP-ENG-042: Escalator Emergency Maintenance & Comb Plate Standards",
        "filename": "SOP-ENG-042_Escalator_Maintenance.docx",
        "file_type": "docx",
        "department": "Engineering",
        "category": "SOP",
        "version": "2.4",
        "uploaded_by": "Chief Plant Engineer",
        "raw_text": """
[Page 1]
METRO INFRASTRUCTURE ENGINEERING MANUAL: SOP-ENG-042
TITLE: HEAVY-DUTY TRANSIT ESCALATOR INSPECTION & COMB PLATE MAINTENANCE
APPLICABILITY: ALL METRO PASSENGER STATIONS | DISCIPLINE: MECHANICAL & PLANT

1. SCOPE AND TECHNICAL SPECIFICATIONS
Heavy-duty transit escalators operating under continuous 20-hour daily metro duty cycles require strict mechanical clearance monitoring to prevent passenger shoe entrapment, step detachment, and drive failure. All station escalator assets must comply with EN 115 transit specifications.

2. COMB PLATE CLEARANCE AND COMB-TO-STEP ENGAGEMENT
- Comb-to-step tooth meshing depth shall not be less than 4.0 mm under all dynamic transit load conditions.
- Clearance between comb teeth and step tread grooves must strictly be maintained between 1.0 mm and 2.5 mm. Any gap exceeding 3.0 mm mandates immediate physical barricading and shutdown of the escalator.
- Comb plate deflection safety microswitches must trip if horizontal force exceeds 300 N or vertical lifting force exceeds 250 N.

[Page 2]
3. STEP CHAIN ELONGATION AND DRIVE SYSTEM INSPECTION
- Step chain tension must be calibrated using hydraulic tension gauges every 30 days. Maximum permissible chain elongation is 1.5% of nominal link pitch.
- Drive gearboxes require semi-annual oil viscosity analysis. Lubricant replacement shall occur every 12 months or 8,000 operational hours.
- Emergency brake torque must be measured with calibrated strain-gauge wrenches every quarter (Target: 1,850 Nm ± 50 Nm).
- Any abnormal vibration or grinding sound from the lower reversing station requires immediate technician dispatch within 30 minutes.

4. PREVENTIVE MAINTENANCE SCHEDULE
- Daily visual inspection before revenue start (05:00 hrs).
- Bi-weekly emergency stop button and skirt panel safety switch electrical interlock tests.
- Quarterly comprehensive mechanical overhaul and drive shear pin replacement.
        """
    },
    {
        "title": "LOG-ENG-2024-88: Escalator Step Chain Failure & Shear Pin Incident Report",
        "filename": "LOG-ENG-2024-88_Escalator_Incident_Report.txt",
        "file_type": "txt",
        "department": "Engineering",
        "category": "Incident Log",
        "version": "1.0",
        "uploaded_by": "Station Engineering Lead",
        "raw_text": """
[Page 1]
INCIDENT INVESTIGATION REPORT: LOG-ENG-2024-88
STATION: Station 4 (Central Junction) | ASSET ID: ESC-CJ-03 (Concourse to Platform 2)
DATE OF OCCURRENCE: 2024-10-18 18:42 HRS (EVENING PEAK)

1. INCIDENT DESCRIPTION
At 18:42 hrs during maximum evening passenger surge, Escalator ESC-CJ-03 shuddered violently with an audible metallic fracture sound, triggering automatic emergency brake lockup and stopping abruptly with 45 passengers onboard. Minor passenger jostling occurred; Station Marshals immediately assisted passengers to stairs. No major physical injuries were reported.

2. ROOT CAUSE ANALYSIS & FINDINGS
Mechanical teardown revealed:
- Drive shear pin sheared off due to excessive mechanical load combined with progressive fatigue.
- Lower return step chain had elongated by 2.2% (exceeding SOP-ENG-042 limit of 1.5%), causing misaligned step entry into the comb plate.
- Comb plate tooth #7 and #8 had sustained micro-cracking from uncalibrated passenger impact.
- Maintenance records revealed the previous bi-weekly inspection on October 4 had omitted hydraulic chain tension calibration due to technician shift handover gap.

[Page 2]
3. CORRECTIVE RESOLUTION APPLIED
- Installed upgraded titanium-alloy shear pin assembly with rated shear capacity of 2,400 N.
- Complete replacement of lower reversing step chain links and recalibration of tension springs.
- Replaced comb plate assembly and reset comb-to-step tooth gap precisely to 1.8 mm.
- Tested emergency brake stop deceleration curve under 100% simulated deadweight load.
- Asset returned to active passenger service on 2024-10-19 at 04:30 hrs after Station Manager sign-off.
        """
    },
    {
        "title": "SOP-OPS-109: CBTC Signaling Degraded Mode & Train Dispatch Protocol",
        "filename": "SOP-OPS-109_CBTC_Signaling_Protocol.pdf",
        "file_type": "pdf",
        "department": "Operations",
        "category": "SOP",
        "version": "1.0",
        "uploaded_by": "Operations Controller",
        "raw_text": """
[Page 1]
METRO TRAIN OPERATIONS DIRECTIVE: SOP-OPS-109
TITLE: CBTC SIGNALING DEGRADED MODE & TRAIN DISPATCH STANDARD
REVISION: 1.0 | CLASSIFICATION: STRICT OPERATIONAL COMPLIANCE

1. NORMAL CBTC OPERATIONS
Under nominal Communication-Based Train Control (CBTC) GoA2 operations, train headways are automatically managed at 180 seconds (3 minutes) with continuous radio-frequency wayside communication and Automatic Train Protection (ATP) speed enforcement up to maximum line design speed of 75 km/h in tunnel sections.

2. DEGRADED FALLBACK OPERATIONS (RADIO LINK LOSS)
If any train loses bi-directional radio communication with wayside zone controllers for more than 4 consecutive seconds:
- The on-board ATP system automatically commands service braking to bring the train to a controlled halt.
- Train Operator must switch propulsion selector from Automatic Train Operation (ATO) to Restricted Manual (RM) mode.
- In RM Mode, maximum permissible train speed ceiling is strictly capped at 25 km/h.
- Operations Control Center (OCC) shall adjust mainline fleet headway from 3 minutes to 8 minutes across the corridor.

[Page 2]
3. POINT SWITCH & INTERLOCKING ANOMALY
In the event of turnout switch detection failure at crossover junctions:
- Signal Maintainer must be dispatched with manual crank handle.
- Point must be clamped and padlocked in desired route before train passage.
- Maximum allowable train passage speed over clamped hand-operated switches is 15 km/h.
        """
    },
    {
        "title": "CIRC-OPS-2024-V2: Mainline Maximum Permissible Speed Directive",
        "filename": "CIRC-OPS-2024-V2_Speed_Circular.docx",
        "file_type": "docx",
        "department": "Operations",
        "category": "Circular",
        "version": "2.0",
        "uploaded_by": "Safety & Technical Committee",
        "raw_text": """
[Page 1]
OPERATIONAL DIRECTIVE & TECHNICAL CIRCULAR: CIRC-OPS-2024-V2
TITLE: REVISED MAINLINE AND TUNNEL SPEED CEILING DIRECTIVE
SUPERSEDES: PREVIOUS DRAFT SPEED SCHEDULES | EFFECTIVE DATE: 2024-11-01

1. EXECUTIVE NOTICE AND CONTRADICTION NOTICE
Following acoustic vibration studies and track resonance measurements conducted by Railway Standards and Research Organization, all train operators and OCC dispatchers are notified of revised maximum line speed limits:

- Maximum permissible train speed inside all underground tunnel segments is revised to 60 km/h (Note: Previous SOP-OPS-109 Version 1.0 permitted 75 km/h. The 75 km/h limit is explicitly declared obsolete due to ballast degradation risks).
- Maximum speed over viaduct bridges with crosswinds exceeding 45 km/h is restricted to 40 km/h.
- Headway during degraded signaling mode shall be maintained at 10 minutes rather than 8 minutes to prevent bunching at terminus stations.

2. HUMAN VERIFICATION & OPERATIONAL INSTRUCTION
Station controllers must verify train operator adherence via SCADA event logs. Any operator exceeding 60 km/h in underground zones will trigger an automatic speed trap penalty.
        """
    },
    {
        "title": "LOG-RS-2024-12: Rolling Stock Traction Inverter Overheating & Arc Analysis",
        "filename": "LOG-RS-2024-12_Traction_Inverter_Report.pdf",
        "file_type": "pdf",
        "department": "Engineering",
        "category": "Maintenance Report",
        "version": "1.2",
        "uploaded_by": "Rolling Stock Depot Engineer",
        "raw_text": """
[Page 1]
DEPOT MAINTENANCE REPORT: LOG-RS-2024-12
ROLLING STOCK ASSET: TRAIN SET TS-08 | COMPONENT: TRACTION INVERTER VVVF-2
DISCIPLINE: ELECTRICAL ROLLING STOCK | INVESTIGATION TYPE: RECURRING FAULT

1. INCIDENT PATTERN SYNOPSIS
During peak ambient heat conditions (ambient temperatures exceeding 38°C), Train Set TS-08 experienced recurring IGBT power module over-temperature alarms while negotiating elevated viaduct inclines between Station 4 and Station 7. Three identical occurrences were logged over an 18-day period:
- Case 1: July 12, 14:15 hrs at Station 4 (Ambient 39.2°C)
- Case 2: July 21, 15:10 hrs at Station 6 (Ambient 40.1°C)
- Case 3: July 30, 13:45 hrs at Station 7 (Ambient 38.8°C)

[Page 2]
2. TECHNICAL ROOT CAUSE
Inspection at Main Depot revealed severe accumulation of airborne dust and construction debris within the heat sink cooling fins of Traction Inverter Unit VVVF-2. The forced-air ventilation blower fan was drawing 18% less CFM due to partially clogged intake filter meshes. Under sustained acceleration on steep viaduct gradients, the inverter junction temperature reached 124°C, triggering thermal self-protection cut-off.

3. PREVENTIVE ACTIONS & SCHEDULE
- Ultrasonic cleaning of all aluminum heat sink cooling fins across all 25 active metro train sets.
- Inverter air intake filter replacement interval shortened from 60 days to 20 days during high-temperature months (April through September).
- Installed continuous telemetry thermal sensors on IGBT modules transmitting real-time alerts to OCC SCADA console.
        """
    },
    {
        "title": "CIRC-MGT-2025: Annual Statutory Safety Audit & CMRS Compliance",
        "filename": "CIRC-MGT-2025_Statutory_Compliance.pdf",
        "file_type": "pdf",
        "department": "Management",
        "category": "Compliance Manual",
        "version": "1.0",
        "uploaded_by": "Managing Director's Office",
        "raw_text": """
[Page 1]
BOARD OF DIRECTORS EXECUTIVE CIRCULAR: CIRC-MGT-2025
TITLE: ANNUAL STATUTORY SAFETY AUDIT & REGULATORY COMPLIANCE MANDATE
AUTHORITY: MANAGING DIRECTOR | APPLICABILITY: ALL METRO HEADS OF DEPARTMENT

1. STATUTORY COMPLIANCE DIRECTIVE
Notice is hereby served that the annual inspection by the Commissioner of Metro Railway Safety (CMRS) and Central Fire & Life Safety Directorate will commence on 15th December 2026. Non-compliance with statutory safety requirements carries severe operational penalties, including potential suspension of commercial passenger licenses.

2. DEPARTMENTAL RESPONSIBILITIES AND SUBMISSION TIMELINES
All department heads shall submit verified certification packages before 30th November 2026:
- Engineering Department: Submit ultrasonic rail flaw testing logs, 750V DC substation breaker trip test records, and transit escalator quarterly load test certificates.
- Safety Department: Deliver verified emergency tunnel evacuation drill completion reports and fire hydrants pressure test certificates.
- Operations Department: Provide driver certification records, psychometric evaluation compliance, and CBTC backup radio availability metrics (minimum 99.98% uptime).
- HR & Finance Department: Submit mandatory medical fitness review records for all safety-critical staff.
        """
    },
    {
        "title": "POL-HR-03: Metro Operational Staff Fatigue Risk & Shift Policy",
        "filename": "POL-HR-03_Fatigue_Management_Policy.docx",
        "file_type": "docx",
        "department": "HR & Finance",
        "category": "Circular",
        "version": "2.1",
        "uploaded_by": "HR Operations Director",
        "raw_text": """
[Page 1]
HUMAN RESOURCES OPERATIONAL POLICY: POL-HR-03
TITLE: CREW FATIGUE RISK MANAGEMENT & OPERATOR SHIFT SCHEDULING
TARGET: TRAIN OPERATORS, OCC DISPATCHERS, POWER CONTROLLERS

1. PURPOSE AND FATIGUE SAFEGUARDS
Metro train driving and central dispatching demand intense cognitive alertness. Scientific studies establish that fatigue significantly elevates risk of Signal Passed at Danger (SPAD) incidents and delayed emergency response.

2. MANDATORY SHIFT RESTRICTIONS
- Maximum continuous driving shift for any Train Operator shall not exceed 4 continuous hours without a mandatory 30-minute restorative rest break in the Crew Lounge.
- Maximum cumulative duty hours per day is strictly capped at 8 hours.
- Mandatory minimum rest between successive shifts is 12 consecutive hours. Double consecutive shifts are strictly prohibited under Railway Safety regulations.
- Biometric breathalyzer and reaction-time testing must be successfully passed at the depot sign-on desk before cab authorization keys are released.
        """
    }
]

def seed_database():
    init_db()
    conn = get_db_connection()
    cursor = conn.cursor()

    # 1. Create Default Users (Demo ready)
    existing_user = cursor.execute("SELECT id FROM users WHERE email = ?", ("operator@metro.gov",)).fetchone()
    if not existing_user:
        hashed_pwd = hash_password("metro123")
        cursor.execute("""
            INSERT INTO users (email, full_name, password_hash, department, role, language_pref)
            VALUES (?, ?, ?, ?, ?, ?)
        """, ("operator@metro.gov", "Rajesh Kumar", hashed_pwd, "Operations", "Chief Station Controller", "en"))

        cursor.execute("""
            INSERT INTO users (email, full_name, password_hash, department, role, language_pref)
            VALUES (?, ?, ?, ?, ?, ?)
        """, ("engineer@metro.gov", "Anjali Nair", hashed_pwd, "Engineering", "Senior Maintenance Lead", "ml"))

        cursor.execute("""
            INSERT INTO users (email, full_name, password_hash, department, role, language_pref)
            VALUES (?, ?, ?, ?, ?, ?)
        """, ("safety@metro.gov", "Vipin Sharma", hashed_pwd, "Safety & Security", "Safety Compliance Officer", "en"))

        cursor.execute("""
            INSERT INTO users (email, full_name, password_hash, department, role, language_pref)
            VALUES (?, ?, ?, ?, ?, ?)
        """, ("director@metro.gov", "Dr. S. Menon", hashed_pwd, "Management", "Operations Director", "en"))
        print("Seeded default users (operator@metro.gov / metro123).")

    # 2. Seed Documents if empty
    doc_count = cursor.execute("SELECT COUNT(*) as count FROM documents").fetchone()["count"]
    if doc_count == 0:
        print("Seeding sample metro operational documents...")
        doc_ids = []

        for d in SAMPLE_DOCS:
            pages_raw = d["raw_text"].strip().split("[Page ")
            pages_data = []
            for p in pages_raw:
                if not p.strip():
                    continue
                lines = p.strip().split("\n", 1)
                p_num_str = lines[0].split("]")[0].strip()
                p_text = lines[1] if len(lines) > 1 else lines[0]
                try:
                    p_num = int(p_num_str)
                except Exception:
                    p_num = 1
                pages_data.append({"page_number": p_num, "text": p_text})

            chunks = chunk_document(pages_data, target_chunk_size=200)

            # Insert document
            cursor.execute("""
                INSERT INTO documents (
                    title, filename, file_path, file_type, department, category,
                    version, page_count, word_count, file_size, status, uploaded_by, raw_text
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                d["title"], d["filename"], f"/uploads/{d['filename']}", d["file_type"],
                d["department"], d["category"], d["version"], len(pages_data),
                len(d["raw_text"].split()), len(d["raw_text"].encode('utf-8')),
                "processed", d["uploaded_by"], d["raw_text"]
            ))
            doc_id = cursor.lastrowid
            doc_ids.append(doc_id)

            # Insert chunks
            for c in chunks:
                cursor.execute("""
                    INSERT INTO document_chunks (
                        document_id, chunk_index, page_number, section_title, text_content
                    ) VALUES (?, ?, ?, ?, ?)
                """, (doc_id, c["chunk_index"], c["page_number"], c["section_title"], c["text_content"]))

            # Generate and insert summary
            summary = generate_document_summary(d["title"], d["raw_text"], chunks, d["department"])
            cursor.execute("""
                INSERT INTO summaries (
                    document_id, short_summary, detailed_summary, key_points,
                    keywords, action_items, important_dates, equipment_ids, responsible_persons,
                    dept_safety_summary, dept_engineering_summary, dept_operations_summary,
                    dept_management_summary, source_references
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                doc_id,
                summary["short_summary"],
                summary["detailed_summary"],
                json.dumps(summary["key_points"]),
                json.dumps(summary["keywords"]),
                json.dumps(summary["action_items"]),
                json.dumps(summary["important_dates"]),
                json.dumps(summary.get("equipment_ids", [])),
                json.dumps(summary.get("responsible_persons", [])),
                summary["dept_safety_summary"],
                summary["dept_engineering_summary"],
                summary["dept_operations_summary"],
                summary["dept_management_summary"],
                json.dumps(summary["source_references"])
            ))

        # 3. Seed Intelligent Document Memory Links
        # Links: Escalator Failure Incident (Doc 3) -> Maintenance SOP (Doc 2) -> Incident Report (Doc 3)
        cursor.execute("""
            INSERT INTO document_memory (
                incident_title, incident_date, equipment_involved, root_cause,
                resolution, related_doc_ids, sop_doc_id, maintenance_doc_id,
                incident_doc_id, operational_insight
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "Escalator Step Chain Elongation & Shear Pin Tripping",
            "2024-10-18",
            "Escalator ESC-CJ-03 (Central Junction)",
            "Lower return step chain elongated by 2.2% (exceeding 1.5% limit), leading to comb plate friction and subsequent shear pin fracture.",
            "Replaced drive shear pin with titanium-alloy assembly, calibrated chain tension springs, and restored comb gap to 1.8 mm.",
            json.dumps([2, 3]),
            2, 3, 3,
            "Preventive routine requires mandatory hydraulic tension gauge checks every 30 days. Skipping tension check during shift handovers was the critical root failure trigger."
        ))

        cursor.execute("""
            INSERT INTO document_memory (
                incident_title, incident_date, equipment_involved, root_cause,
                resolution, related_doc_ids, sop_doc_id, maintenance_doc_id,
                incident_doc_id, operational_insight
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "CBTC Wayside Zone Controller Radio Timeout & Degraded Brake Hold",
            "2024-09-04",
            "CBTC Wayside Radio Antennas (Sector 2)",
            "Intermittent multi-path RF reflection in tunnel curve caused >4 sec packet drop, commanding fail-safe ATP emergency service stop.",
            "Switched to Restricted Manual (RM) 25 km/h mode, OCC widened fleet headway to 8 minutes, replaced leaky feeder RF coaxial splice.",
            json.dumps([4, 5]),
            4, 4, 4,
            "When RF loss occurs in curve zones, Train Operators must smoothly switch to RM mode without cycling propulsion circuit breakers to avoid stalling follow-up trains."
        ))

        cursor.execute("""
            INSERT INTO document_memory (
                incident_title, incident_date, equipment_involved, root_cause,
                resolution, related_doc_ids, sop_doc_id, maintenance_doc_id,
                incident_doc_id, operational_insight
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "Traction Inverter VVVF IGBT Thermal Overload during Elevated Incline",
            "2024-07-30",
            "Rolling Stock TS-08 Traction Inverter",
            "Ambient temperature >38°C combined with dust-clogged heat sink fins reduced cooling airflow CFM by 18%, pushing junction temp to 124°C.",
            "Ultrasonic cleaning of heat sink fins; shortened air filter replacement interval from 60 days to 20 days during summer months.",
            json.dumps([6]),
            6, 6, 6,
            "Rolling stock operating on steep elevated viaducts requires elevated cooling airflow during peak summer hours (12:00-16:00 hrs). Filter status must be monitored proactively."
        ))

        # 4. Seed Document Conflicts
        cursor.execute("""
            INSERT INTO conflicts (
                title, doc1_id, doc2_id, doc1_version, doc2_version,
                conflict_type, doc1_text, doc2_text, conflict_description, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "Contradiction in Tunnel Segment Maximum Speed Ceiling",
            4, 5, "1.0", "2.0",
            "Instruction Contradiction",
            "SOP-OPS-109 Section 1: Maximum line design speed of 75 km/h in tunnel sections under normal CBTC operations.",
            "CIRC-OPS-2024-V2 Section 1: Maximum permissible train speed inside all underground tunnel segments is strictly revised to 60 km/h.",
            "SOP-OPS-109 v1.0 specifies 75 km/h while newer Circular CIRC-OPS-2024-V2 caps maximum speed at 60 km/h due to ballast resonance. Operators risk automated speed trap violation if following older SOP.",
            "pending_human_verification"
        ))

        cursor.execute("""
            INSERT INTO conflicts (
                title, doc1_id, doc2_id, doc1_version, doc2_version,
                conflict_type, doc1_text, doc2_text, conflict_description, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "Discrepancy in Degraded Mode Headway Dispatch Interval",
            4, 5, "1.0", "2.0",
            "Version Mismatch",
            "SOP-OPS-109 Section 2: OCC shall adjust mainline fleet headway from 3 minutes to 8 minutes across the corridor.",
            "CIRC-OPS-2024-V2 Section 1: Headway during degraded signaling mode shall be maintained at 10 minutes rather than 8 minutes.",
            "Dispatch headway buffer during radio link loss differs between 8 minutes (SOP) and 10 minutes (Circular). Requires operational clarification from Chief Controller.",
            "pending_human_verification"
        ))

        cursor.execute("""
            INSERT INTO conflicts (
                title, doc1_id, doc2_id, doc1_version, doc2_version,
                conflict_type, doc1_text, doc2_text, conflict_description, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "Escalatorskirt Safety Switch Inspection Frequency Discrepancy",
            2, 3, "2.4", "1.0",
            "Outdated Parameter",
            "SOP-ENG-042: Bi-weekly emergency stop button and skirt panel safety switch electrical interlock tests.",
            "LOG-ENG-2024-88: Maintenance records revealed previous inspection omitted hydraulic tension calibration due to 14-day shift handover gap.",
            "The 14-day inspection cycle allowed critical chain elongation to compound unmonitored during peak holiday traffic.",
            "pending_human_verification"
        ))

        # 5. Seed Hidden Knowledge Discoveries
        cursor.execute("""
            INSERT INTO hidden_knowledge (
                pattern_title, recurrence_count, equipment, stations_involved,
                discovery_insight, risk_level, supporting_doc_ids, recommended_prevention
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "Monsoon High-Humidity Escalator Skirt Switch Interlock Tripping",
            4,
            "Station Escalators (Comb & Skirt Sensors)",
            json.dumps(["Station 4 (Central)", "Station 6 (North Gate)", "Station 9 (Terminal)"]),
            "Microswitch contacts in lower return pits experience moisture condensation during humid days with relative humidity >85%, triggering false emergency stop latching.",
            "Medium",
            json.dumps([2, 3]),
            "Retrofit IP67-rated sealed microswitches and install 15W silica cabinet dehumidifiers in all below-grade escalator pits."
        ))

        cursor.execute("""
            INSERT INTO hidden_knowledge (
                pattern_title, recurrence_count, equipment, stations_involved,
                discovery_insight, risk_level, supporting_doc_ids, recommended_prevention
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "Summer Peak Afternoon Traction Inverter Thermal Cut-offs",
            3,
            "Rolling Stock VVVF-2 Inverters",
            json.dumps(["Station 4", "Station 6", "Station 7 (Elevated Viaduct)"]),
            "Thermal cut-offs occur exclusively between 13:30 and 16:00 hrs on elevated viaduct gradients when ambient temperature exceeds 38°C due to intake filter dust buildup.",
            "High",
            json.dumps([6]),
            "Mandate 20-day high-efficiency filter washouts during summer and throttle traction acceleration rate by 10% on elevated inclines when ambient temperature exceeds 38°C."
        ))

        cursor.execute("""
            INSERT INTO hidden_knowledge (
                pattern_title, recurrence_count, equipment, stations_involved,
                discovery_insight, risk_level, supporting_doc_ids, recommended_prevention
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "Wayside CBTC Leaky Feeder Signal Attenuation in High-Curvature Tunnels",
            5,
            "CBTC RF Wayside Coaxial Antennas",
            json.dumps(["Tunnel Sector 2", "Curve Section C-14"]),
            "Trains operating at >65 km/h experience intermittent packet dropout exceeding 3.5 seconds at curved tunnel transition zones due to structural concrete rebar RF multi-path interference.",
            "High",
            json.dumps([4, 5]),
            "Install redundant secondary RF repeaters at tunnel kilometer markers KM 12.4 and KM 14.8, or maintain speed below 60 km/h as recommended in CIRC-OPS-2024-V2."
        ))

        # 6. Seed Compliance & Alerts
        cursor.execute("""
            INSERT INTO alerts (
                title, alert_type, severity, department, due_date, related_doc_id, is_read
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            "Commissioner of Metro Railway Safety (CMRS) Statutory Audit",
            "compliance", "Critical", "Management", "2026-12-15", 7, 0
        ))

        cursor.execute("""
            INSERT INTO alerts (
                title, alert_type, severity, department, due_date, related_doc_id, is_read
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            "Outdated SOP Warning: SOP-OPS-109 Tunnel Speed Exceeds Safety Directive",
            "outdated_document", "High", "Operations", "2026-11-20", 4, 0
        ))

        cursor.execute("""
            INSERT INTO alerts (
                title, alert_type, severity, department, due_date, related_doc_id, is_read
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            "Escalator Hydraulic Tension Overhaul & Step Chain Calibration Cycle",
            "deadline", "High", "Engineering", "2026-11-18", 2, 0
        ))

        cursor.execute("""
            INSERT INTO alerts (
                title, alert_type, severity, department, due_date, related_doc_id, is_read
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            "Rolling Stock Inverter Summer Filter Replacement Cycle Due",
            "recurring_incident", "Medium", "Engineering", "2026-11-25", 6, 0
        ))

        cursor.execute("""
            INSERT INTO alerts (
                title, alert_type, severity, department, due_date, related_doc_id, is_read
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            "Mandatory Tunnel Emergency Evacuation Staff Drill Certification",
            "review_pending", "Critical", "Safety & Security", "2026-11-30", 1, 0
        ))

        print("Seeded rich sample documents, memory links, conflicts, hidden knowledge, and alerts successfully.")

    conn.commit()
    conn.close()

if __name__ == "__main__":
    seed_database()
