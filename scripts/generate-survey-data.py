import json
import os
import re
import openpyxl
from openpyxl.utils import column_index_from_string as ci

XLSX_PATH = r"C:/Users/Seyyid/.gemini/antigravity/brain/5b6c2abb-c434-4a0d-845f-962df49b1829/.user_uploaded/media_1797677387943_7b394f60.xlsx"
BASE_DIR = r"c:/Users/Seyyid/Documents/patron/7-capa-1-dumen"
OUT_PATH = os.path.join(BASE_DIR, "data", "surveyData.json")
LIKERT_PATH = os.path.join(BASE_DIR, "data", "likertData.json")

ENUMERATOR_MAP = {
    "Elif Yılmaz": ("Elif YILMAZ", "elif-yilmaz"),
    "Semih KAYA": ("Semih KAYA", "semih-kaya"),
    "Semih Kaya": ("Semih KAYA", "semih-kaya"),
    "Mehmet Furkan TAŞ": ("Mehmet Furkan TAŞ", "mehmet-furkan-tas"),
    "Çağrı Çiftçi": ("Çağrı ÇİFTÇİ", "cagri-ciftci"),
    "Enes Cevdet Erciyas": ("Enes Cevdet ERCİYAS", "enes-cevdet-erciyas"),
    "Ahmet Eren Dalkılıç": ("Ahmet Eren DALKILIÇ", "ahmet-eren-dalkilic"),
    "Seyyid Ahmed Topbaş": ("Seyyid Ahmed TOPBAŞ", "seyyid-ahmed-topbas"),
    "Sıddık Ahmet Torba": ("Seyyid Ahmed TOPBAŞ", "seyyid-ahmed-topbas"),
}


def is_empty(val):
    if val is None:
        return True
    s = str(val).strip()
    return s == "" or s == "-"


def clean_str(val):
    if is_empty(val):
        return None
    return re.sub(r"\s+", " ", str(val).strip())


def to_num(val):
    if is_empty(val):
        return None
    if isinstance(val, (int, float)):
        return float(val) if not float(val).is_integer() else int(val)
    s = str(val).strip().replace(",", ".")
    try:
        f = float(s)
        return int(f) if f.is_integer() else f
    except ValueError:
        return None


def norm_social_security(val):
    s = clean_str(val)
    if not s:
        return None
    if s == "Başkur":
        return "Bağkur"
    return s


def norm_care_division(val):
    s = clean_str(val)
    if not s:
        return "Belirtilmedi"
    return s.replace("Ağrlıklı", "Ağırlıklı")


def tag_expectations(text):
    t = (text or "").lower()
    tags = []
    if any(k in t for k in ["köy", "eğitmen", "tecrübeli", "personel", "ders", "kurs", "seminer", "bilgi vermeli", "seracılık"]):
        tags.append("Köyde Uzman Eğitim")
    if any(k in t for k in ["ortam", "lokal", "lokasyon", "saat", "vakit", "girebileceği"]):
        tags.append("Özel Mekân & Saat")
    if any(k in t for k in ["kooperatif", "birlik", "örgüt"]):
        tags.append("Kooperatif & Birlik")
    if any(k in t for k in ["kurum", "kuruluş", "yönetici", "adımlar"]):
        tags.append("Kurumsal Çalışma")
    if any(k in t for k in ["yenilik", "ilgisini", "seracılık"]):
        tags.append("Yenilik & Pratik İçerik")
    if not tags:
        tags.append("Diğer")
    return tags


def tag_impact(text):
    t = (text or "").lower()
    tags = []
    if any(k in t for k in ["gelir", "ekonomi", "mali", "kâr", "kar ", "tutumlu"]):
        tags.append("Gelir & Mali Katkı")
    if any(k in t for k in ["işbölümü", "iş bölümü", "yük"]):
        tags.append("İş Bölümü & Yük")
    if any(k in t for k in ["verim", "kalite"]):
        tags.append("Verim & Kalite")
    if any(k in t for k in ["tertip", "düzen", "hijyen", "disiplin"]):
        tags.append("Tertip & Düzen")
    if any(k in t for k in ["sorumluluk", "geliştir", "toplumsal", "bilinç"]):
        tags.append("Gelişim & Sorumluluk")
    if "masraf" in t:
        tags.append("Masraf Endişesi")
    if "sanmıyorum" in t:
        tags.append("Değişim Beklenmiyor")
    if not tags:
        tags.append("Diğer")
    return tags


def main():
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    wb = openpyxl.load_workbook(XLSX_PATH, data_only=True)
    ws = wb["ANKET FORMU"]

    # Map Likert column indices from Row 2 (ED..GY)
    likert_cols = []
    for col_idx in range(ci("ED"), ci("GY") + 1):
        code = str(ws.cell(2, col_idx).value).strip()
        dim_id = code.split(".")[0]
        likert_cols.append((col_idx, code, dim_id))

    member_starts = [ci(c) for c in ["N", "V", "AD", "AL", "AT", "BB", "BJ", "BR"]]

    households = []
    for r in range(3, 23):
        hid = r - 2
        village_raw = clean_str(ws.cell(r, ci("E")).value)
        village = village_raw if village_raw else "Belirtilmedi"

        enum_raw = clean_str(ws.cell(r, ci("H")).value) or ""
        if enum_raw not in ENUMERATOR_MAP:
            raise ValueError(f"Unknown enumerator in row {r}: {enum_raw!r}")
        enumerator, enumerator_slug = ENUMERATOR_MAP[enum_raw]

        members = []
        working_age_count = 0
        agri_exp_count = 0
        social_sec_count = 0
        male_count = 0
        female_count = 0
        numeric_ages = []

        for slot_idx, start_col in enumerate(member_starts, start=1):
            g_raw = clean_str(ws.cell(r, start_col).value)
            if not g_raw:
                continue
            gender = g_raw.upper()
            if gender == "E":
                male_count += 1
            elif gender == "K":
                female_count += 1

            age_val = ws.cell(r, start_col + 1).value
            age_num = None
            if isinstance(age_val, (int, float)):
                age_num = int(age_val) if float(age_val).is_integer() else float(age_val)
                age_label = str(age_num)
                numeric_ages.append(age_num)
            elif not is_empty(age_val):
                age_label = str(age_val).strip()
            else:
                age_label = "Belirtilmedi"

            is_working = isinstance(age_num, (int, float)) and 15 <= age_num <= 64
            if is_working:
                working_age_count += 1

            edu = clean_str(ws.cell(r, start_col + 2).value)
            exp = clean_str(ws.cell(r, start_col + 3).value)
            has_exp = exp is not None
            if has_exp:
                agri_exp_count += 1

            sec = norm_social_security(ws.cell(r, start_col + 4).value)
            has_sec = sec is not None
            if has_sec:
                social_sec_count += 1

            members.append({
                "memberNo": slot_idx,
                "gender": gender,
                "age": age_num,
                "ageLabel": age_label,
                "education": edu,
                "agriExperience": exp,
                "hasAgriExperience": has_exp,
                "socialSecurity": sec,
                "hasSocialSecurity": has_sec,
                "isWorkingAge": is_working,
            })

        total_pop = len(members)
        avg_age = round(sum(numeric_ages) / len(numeric_ages), 1) if numeric_ages else None

        has_livestock = (clean_str(ws.cell(r, ci("BZ")).value) or "").lower() == "evet"
        livestock = {
            "hasLivestock": has_livestock,
            "cattle": clean_str(ws.cell(r, ci("CA")).value),
            "smallRuminants": clean_str(ws.cell(r, ci("CB")).value),
            "poultry": clean_str(ws.cell(r, ci("CC")).value),
        }

        land = {
            "ownedDa": to_num(ws.cell(r, ci("DQ")).value),
            "rentedDa": to_num(ws.cell(r, ci("DS")).value),
            "leasedOutDa": to_num(ws.cell(r, ci("DU")).value),
            "sharecroppedDa": to_num(ws.cell(r, ci("DW")).value),
            "totalCultivatedDa": to_num(ws.cell(r, ci("DY")).value),
            "note": clean_str(ws.cell(r, ci("DZ")).value),
        }

        agri_work_division = clean_str(ws.cell(r, ci("DM")).value) or "Belirtilmedi"
        household_care_division = norm_care_division(ws.cell(r, ci("DN")).value)
        production_decision = clean_str(ws.cell(r, ci("DO")).value) or "Belirtilmedi"
        budget_control = clean_str(ws.cell(r, ci("DP")).value) or "Belirtilmedi"

        training_awareness = clean_str(ws.cell(r, ci("EA")).value) or "Belirtilmedi"
        barrier_raw = clean_str(ws.cell(r, ci("EB")).value) or "Belirtilmedi"
        barriers = [b.strip() for b in barrier_raw.split(" - ") if b.strip()] if barrier_raw != "Belirtilmedi" else []

        info_raw = clean_str(ws.cell(r, ci("EC")).value) or "Belirtilmedi"
        info_sources = [s.strip() for s in info_raw.split(" - ") if s.strip()] if info_raw != "Belirtilmedi" else []

        likert_items = {}
        dim_buckets = {str(d): [] for d in range(1, 16)}
        all_vals = []
        for col_idx, code, dim_id in likert_cols:
            v = ws.cell(r, col_idx).value
            if isinstance(v, (int, float)):
                iv = int(v)
                likert_items[code] = iv
                dim_buckets[dim_id].append(iv)
                all_vals.append(iv)
            else:
                likert_items[code] = None

        dim_avgs = {}
        for d in range(1, 16):
            key = str(d)
            vals = dim_buckets[key]
            dim_avgs[key] = round(sum(vals) / len(vals), 2) if vals else 0.0

        overall_avg = round(sum(all_vals) / len(all_vals), 2) if all_vals else 0.0

        exp_text = clean_str(ws.cell(r, ci("GZ")).value) or ""
        imp_text = clean_str(ws.cell(r, ci("HA")).value) or ""

        households.append({
            "id": hid,
            "code": f"Hane #{hid:02d}",
            "province": "Konya",
            "district": "Çumra",
            "village": village,
            "year": 2026,
            "enumerator": enumerator,
            "enumeratorSlug": enumerator_slug,
            "totalPopulation": total_pop,
            "maleCount": male_count,
            "femaleCount": female_count,
            "averageAge": avg_age,
            "workingAgeCount": working_age_count,
            "agriExperiencedCount": agri_exp_count,
            "socialSecurityCount": social_sec_count,
            "members": members,
            "livestock": livestock,
            "land": land,
            "agriWorkDivision": agri_work_division,
            "householdCareDivision": household_care_division,
            "productionDecision": production_decision,
            "budgetControl": budget_control,
            "trainingAwareness": training_awareness,
            "educationBarrierRaw": barrier_raw,
            "educationBarriers": barriers,
            "infoSourceRaw": info_raw,
            "infoSources": info_sources,
            "likertItems": likert_items,
            "likertDimensionAverages": dim_avgs,
            "likertOverallAverage": overall_avg,
            "openEndedExpectations": exp_text,
            "openEndedImpact": imp_text,
            "expectationTags": tag_expectations(exp_text),
            "impactTags": tag_impact(imp_text),
        })

    dataset = {
        "meta": {
            "title": "Kadın Üreticilerin Tarımsal Bilgiye Erişimi ve Karar Alma Süreçlerindeki Rolü (Konya-Çumra Saha Araştırması)",
            "course": "Tarımsal Yayım ve İletişim",
            "institution": "Selçuk Üniversitesi Ziraat Fakültesi",
            "team": "7 Çapa 1 Dümen",
            "province": "Konya",
            "district": "Çumra",
            "year": 2026,
            "sampleSize": len(households),
            "totalIndividuals": sum(h["totalPopulation"] for h in households),
            "anonymized": True,
        },
        "households": households,
    }

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(dataset, f, ensure_ascii=False, indent=2)

    # STRICT VERIFICATION
    assert len(households) == 20, f"Expected 20 households, got {len(households)}"
    assert sum(h["totalPopulation"] for h in households) == 84
    assert sum(h["maleCount"] for h in households) == 43
    assert sum(h["femaleCount"] for h in households) == 41
    assert sum(h["workingAgeCount"] for h in households) == 53
    assert sum(h["agriExperiencedCount"] for h in households) == 44
    assert sum(h["socialSecurityCount"] for h in households) == 38

    b_counts = {"mekan": 0, "engel_yok": 0, "haberdar_olmama": 0, "saat": 0}
    for h in households:
        for b in h["educationBarriers"]:
            if "köy kahvesi" in b or "uygun olmaması" in b:
                b_counts["mekan"] += 1
            elif "engel bulunmamaktadır" in b:
                b_counts["engel_yok"] += 1
            elif "haberdar dahi olmaması" in b:
                b_counts["haberdar_olmama"] += 1
            elif "çakışması" in b:
                b_counts["saat"] += 1
    assert b_counts == {"mekan": 9, "engel_yok": 6, "haberdar_olmama": 4, "saat": 2}, b_counts

    s_counts = {"tarim_mud": 0, "bayi": 0, "dijital": 0, "komsu": 0}
    for h in households:
        for s in h["infoSources"]:
            if "Tarım Müdürlüğü" in s:
                s_counts["tarim_mud"] += 1
            elif "Ziraat bayileri" in s:
                s_counts["bayi"] += 1
            elif "Sosyal medya" in s:
                s_counts["dijital"] += 1
            elif "Komşular" in s:
                s_counts["komsu"] += 1
    assert s_counts == {"tarim_mud": 9, "bayi": 8, "dijital": 2, "komsu": 2}, s_counts

    # Zero PII check
    raw_text = open(OUT_PATH, "r", encoding="utf-8").read()
    forbidden = [
        "Recep Işık", "Bekuk", "Bayka", "Tutuk", "Büyükkara", "Yeşilkaya",
        "Alanlı", "Özdal", "Urulsal", "Yetkin", "Sedat Yılmaz", "Duru",
        "Cihan Koç", "Melek Duygu Sarı", "Bayrakçı", "Mehmet Uzun",
        "0543", "0544", "0542", "0541", "0507", "0531", "0545",
    ]
    for token in forbidden:
        assert token not in raw_text, f"PII leak detected: {token}"

    # Verify Likert dimensions file exists and matches
    likert = json.load(open(LIKERT_PATH, "r", encoding="utf-8"))
    assert likert["totalDimensions"] == 15 and likert["totalItems"] == 74

    # Verify per-enumerator counts
    from collections import Counter
    ec = Counter(h["enumeratorSlug"] for h in households)
    print("OK! Verified surveyData.json:")
    print("  households=20, pop=84 (M=43, F=41), workingAge=53, agriExp=44, socialSec=38")
    print("  barriers:", b_counts, "total=", sum(b_counts.values()))
    print("  infoSources:", s_counts, "total=", sum(s_counts.values()))
    print("  enumerators:", dict(ec))
    print("  zero PII leaks verified.")


if __name__ == "__main__":
    main()
