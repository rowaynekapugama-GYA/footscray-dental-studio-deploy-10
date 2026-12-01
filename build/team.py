"""Practitioners shown on Meet the Team, on their own profile pages (/dentists/dr-<slug>/)
and in the Meet the Team dropdown in the main menu. One list, shared by glow.py (header)
and rollout.py (pages)."""

# Featured practitioners — client-supplied photos live at /assets/img/team-<slug>.jpg
# (initial-tile fallback shows until the headshot file is added). Bios: the client's
# supplied bio text goes in `bio` verbatim; None renders a for-review placeholder.
TEAM_FEATURED = [
    # Bio: the "Meet Adeela" text from their Footscray content doc (1 Dec 2026),
    # also on their profile page (build/copy/28-dr-adeela-younis-profile-copy.md).
    {"name": "Dr Adeela Younis", "slug": "adeela", "init": "A",
     "photo": "https://i.imgur.com/RfRurFT.jpeg", "bio": [
        "Dr Adeela Younis is a general and cosmetic dentist who also sees patients at Footscray Dental Studio in Footscray, bringing more than 19 years of experience in general dentistry. She graduated with a Bachelor of Dental Surgery (BDS) in 2007 and later gained her Australian Dental Council (ADC) certification, and has continued to build her skills through ongoing study and years of hands-on practice.",
        "Dr Adeela's approach is calm, gentle and personalised. She wants every patient to feel comfortable, listened to and well informed, whether they are attending for a routine check-up, an urgent toothache or a larger treatment plan. She has worked alongside dental professionals in both Australia and overseas, and keeps up to date with current developments so that the options she discusses reflect contemporary, evidence-informed practice.",
        "As a mother, Dr Adeela understands how daunting a dental visit can feel for children, and children's dentistry is one of her areas of interest. She takes her time with younger patients, helping them feel at ease and build positive experiences from an early age.",
        "She speaks English, Urdu, Hindi and Punjabi, which helps her talk with patients and families from many backgrounds in the language they are most comfortable with.",
        "For Dr Adeela, good dentistry is about relationships as much as treatment. She enjoys caring for individuals and families over the long term, and welcomes new patients at Footscray Dental Studio.",
    ]},
    # Bio: the "Meet Zainab" text from their Footscray content doc (1 Dec 2026),
    # also on their profile page (build/copy/29-dr-zainab-zahid-profile-copy.md).
    {"name": "Dr Zainab Zahid", "slug": "zainab", "init": "Z",
     "photo": "https://i.imgur.com/d5mE2Hw.jpeg", "bio": [
        "Dr Zainab Zahid is a general dentist who also treats patients at Footscray Dental Studio in Footscray. She holds a Bachelor of Dental Surgery (BDS) from Pakistan and is certified by the Australian Dental Council (ADC), and has more than two years of clinical experience in general dentistry.",
        "Dr Zainab's interests include preventive care, restorative dentistry, children's dentistry and tooth extractions. She believes good dental care starts with clear communication, so she takes time to explain what she finds and what your options are, and aims to keep every visit gentle and comfortable.",
        "She keeps learning through continuing education, including both online and hands-on courses, so that her general dentistry skills keep developing.",
        "Away from the practice, Dr Zainab loves to travel, enjoys discovering different cultures through their food, and likes spending time with family and friends.",
    ]},
    # Bio: the "Meet Nikhat" text from their Footscray content doc (1 Dec 2026),
    # also on their profile page (build/copy/30-dr-nikhat-syeda-profile-copy.md).
    {"name": "Dr Nikhat Hashmi Syeda", "slug": "nikhat", "init": "N",
     "photo": "https://i.imgur.com/4T1lHiu.jpeg", "bio": [
        "Dr Nikhat Hashmi Syeda is a general dentist who also treats patients at Footscray Dental Studio in Footscray. She completed her Bachelor of Dental Surgery (BDS) in India and is certified by the Australian Dental Council (ADC) in Melbourne, which means she has met the standards required to register and practise dentistry in Australia.",
        "Dr Nikhat's interests are restorative, rehabilitative and aesthetic dentistry. She aims to give every patient careful, comfortable treatment, and she is continuing her professional development by undertaking a Postgraduate Diploma in Advanced Restorative and Aesthetic Dentistry, which is currently in progress.",
    ]},
    # Added 1 Dec 2026 from "Dr Duy Doan Website Content" (the "Meet Dr Duy" text verbatim)
    # and his supplied headshot (cropped and compressed to /assets/img/team-duy.webp).
    {"name": "Dr Duy Doan", "slug": "duy", "init": "D",
     "photo": "/assets/img/team-duy.webp", "bio": [
        "Dr Duy Doan is a general dentist at Footscray Dental Studio in Footscray. He graduated from the University of Sydney in 2024 with a Doctor of Dental Medicine (DMD) and has been working as a dentist ever since. He has a particular interest in periodontal (gum) care and dental implants, and enjoys the variety of treatments he can provide as a general dentist.",
        "Dr Duy's approach to patient care is built on the belief that everyone has to start somewhere. Whether you have been neglecting your dental care or have been looking after your oral health very well, nobody should feel ashamed of information they lack or of the efforts they have made to improve their own health.",
        "He chose dentistry because he was passionate about biology and physiology during his studies and wanted to work in a hands-on field where he could put those interests to use and keep learning.",
        "On his days off, Dr Duy enjoys going to the movies and making memories with close friends and loved ones.",
        "**Qualifications:** Doctor of Dental Medicine (DMD), University of Sydney, 2024. AHPRA registered dentist (general registration), DEN0002924124.",
    ]},
]
# Dr Alan and Dr Abu Baker removed from the page at the client's request pending their
# photos and details; re-add them to TEAM_FEATURED when those come through.


def profile_url(doc):
    """Each practitioner's own page. dr-duy and dr-zainab match the old Ezy Dental Group
    addresses, so links to the old pages land on the right person."""
    return f"/dentists/dr-{doc['slug']}/"
