export const clinicians = [
  { id: "derya", name: "Dr. Derya Aydın", icon: "heart",
    tr: ["Kardiyoloji", "Kalp sağlığı kontrolleri, tansiyon takibi ve ritim değerlendirmesi.", "Muayeneye gelirken düzenli kullandığınız ilaçların listesini ve varsa son ölçümlerinizi yanınıza alabilirsiniz.", "Türkçe ve İngilizce"],
    en: ["Cardiology", "Heart checkups, blood pressure monitoring and rhythm assessment.", "You can bring a list of your regular medications and any recent blood pressure readings to your visit.", "Turkish and English"] },
  { id: "mert", name: "Dr. Mert Kaya", icon: "scope",
    tr: ["İç Hastalıkları", "Yetişkinler için genel muayene ve kronik hastalık takibi.", "Daha önce yapılmış tahlilleriniz ve önceki muayene notlarınız, görüşmede sağlık geçmişinizi anlatmanıza yardımcı olabilir.", "Türkçe ve İngilizce"],
    en: ["Internal Medicine", "General checkups and ongoing care for adults with chronic conditions.", "Previous lab results and notes from earlier visits can help you explain your medical history during your appointment.", "Turkish and English"] },
  { id: "seda", name: "Dr. Seda Deniz", icon: "baby",
    tr: ["Çocuk Sağlığı", "Bebeklikten ergenliğe rutin kontroller ve gelişim takibi.", "Çocuğunuzun aşı kartını, büyüme kayıtlarını ve görüşmek istediğiniz konuların kısa bir listesini getirebilirsiniz.", "Türkçe ve Almanca"],
    en: ["Pediatrics", "Routine care and growth monitoring from infancy to adolescence.", "You can bring your child’s vaccination record, growth chart and a short list of questions for the visit.", "Turkish and German"] }
];

export const copy = {
  tr: {
    meta: {
      home:["Nora Klinik | Akıllı Klinik", "Nora Klinik’in Antalya için tasarlanan akıllı klinik demosunda bölümleri ve hekimleri inceleyin, örnek randevunuzu planlayın."],
      departments:["Tıbbi bölümler | Nora Klinik", "Kardiyoloji, iç hastalıkları ve çocuk sağlığı bölümlerini tanıyın. Muayene öncesi hazırlık notlarını ve ilgili hekimi görün."],
      doctors:["Hekimler | Nora Klinik", "Nora Klinik’in örnek hekim kadrosunu uzmanlık alanına ve konuşulan dillere göre inceleyin. Uygun bir görüşme saati seçin."],
      contact:["İletişim | Nora Klinik", "Nora Klinik’in çalışma saatlerini, iletişim yollarını ve ziyaret öncesi sık sorulan soruların yanıtlarını inceleyin."],
      missing:["Sayfa bulunamadı | Nora Klinik","Aradığınız bağlantı geçersiz olabilir. Nora Klinik ana sayfasına dönün veya tıbbi bölümleri inceleyin."]
    },
    nav: { home:"Ana sayfa", departments:"Bölümler", doctors:"Hekimler", contact:"İletişim" },
    skip:"İçeriğe geç", menu:"Menü", close:"Kapat", book:"Randevu al", other:"Switch to English",
    eyebrow:"Akıllı klinik", hero:["Sağlığınız için","zaman ayırın."],
    lead:"İhtiyacınıza uygun bölümü bulun, hekiminizi seçin ve randevunuzu birkaç adımda planlayın.",
    browse:"Hekimleri gör", previous:"Önceki hekim", next:"Sonraki hekim", carousel:"Hekimlerimiz",
    departments:"Tıbbi bölümler", all:"Tüm bölümler", details:"Bölümü incele", doctors:"Hekimlerimiz",
    departmentLead:"Bölümünüzü seçin. Muayene öncesinde neler getirebileceğinizi ve hangi hekimle görüşeceğinizi öğrenin.",
    doctorLead:"Hekimlerimizin uzmanlık alanlarını ve görüşme dillerini inceleyin. Size uyan bir saat seçin.",
    prepare:"Muayene öncesi", languages:"Görüşme dilleri", contact:"İletişim", write:"Bize yazın",
    hours:"Çalışma saatleri", weekdays:"Pazartesi – Cuma", saturday:"Cumartesi", sunday:"Pazar", closed:"Kapalı",
    location:"Konyaaltı, Antalya", contactLead:"Ziyaretinizi planlamadan önce çalışma saatlerimize ve sık sorulan sorulara göz atın.",
    faq:"Sık sorulan sorular", questions:[
      ["Randevumu nasıl planlayabilirim?","Randevu al düğmesine basın. Bir bölüm, tarih ve saat seçerek randevu özetini görebilirsiniz. Bu sitede gerçek randevu oluşturulmaz."],
      ["İngilizce görüşme seçeneği var mı?","Görüşme dilleri her hekimin profilinde yer alır. İngilizce seçeneğini Hekimler sayfasında görebilirsiniz."],
      ["Formdaki bilgiler nereye gider?","Bu örnekte alanlar yalnızca tarayıcınızda kontrol edilir. Bilgileriniz kaydedilmez ve herhangi bir kuruma iletilmez."]],
    missing:"Bu sayfayı bulamadık.", lost:"Bağlantı değişmiş veya adresi yanlış yazmış olabilirsiniz.", back:"Ana sayfaya dön",
    demo:"Öğrenci projesidir. Klinik ve hekimler kurgusaldır. Gerçek randevu oluşturulmaz.",
    plan:"Randevu planla", dept:"Bölüm ve hekim", day:"Tarih", time:"Saat", summary:"Özeti gör", edit:"Seçimi değiştir",
    confirm:"Randevu özeti", notice:"Bu bir denemedir. Seçtiğiniz saat için rezervasyon yapılmaz.", done:"Tamam", see:"Profili gör",
    expanded:"Menüyü aç", collapse:"Menüyü kapat", select:"Bölüm seçin", doctor:"Hekim"
  },
  en: {
    meta: {
      home:["Nora Klinik | Smart clinic", "Explore this Antalya smart clinic demo. Browse specialties, meet the doctors and plan a sample appointment in a few steps."],
      departments:["Departments | Nora Klinik", "Explore cardiology, internal medicine and pediatrics. Meet the doctors and see what you can bring to a visit."],
      doctors:["Our doctors | Nora Klinik","Browse the fictional Nora Klinik team by specialty and spoken language. Choose a time for a sample visit."],
      contact:["Contact | Nora Klinik","Find Nora Klinik opening hours, contact options and answers to frequently asked questions before planning a visit."],
      missing:["Page not found | Nora Klinik","This link may be out of date. Go back to the Nora Klinik homepage or explore our departments."]
    },
    nav: { home:"Home", departments:"Departments", doctors:"Doctors", contact:"Contact" },
    skip:"Skip to content", menu:"Menu", close:"Close", book:"Book a visit", other:"Türkçeye geç",
    eyebrow:"Smart clinic", hero:["Make time for","your health."],
    lead:"Find the right department, choose a doctor and plan your visit in a few simple steps.",
    browse:"Meet our doctors", previous:"Previous doctor", next:"Next doctor", carousel:"Our doctors",
    departments:"Departments", all:"All departments", details:"View department", doctors:"Our doctors",
    departmentLead:"Choose a department to see who you’ll meet and what you can bring to your appointment.",
    doctorLead:"Explore our doctors’ specialties and the languages they speak. Choose a time that works for you.",
    prepare:"Before your visit", languages:"Languages", contact:"Contact", write:"Send a message",
    hours:"Opening hours", weekdays:"Monday – Friday", saturday:"Saturday", sunday:"Sunday", closed:"Closed",
    location:"Konyaaltı, Antalya", contactLead:"Check our opening hours and read our frequently asked questions before planning a visit.",
    faq:"Frequently asked questions", questions:[
      ["How do I plan my appointment?","Select Book a visit, then choose a department, date and time to see your summary. This demo does not book real visits."],
      ["Can I have my appointment in English?","The languages spoken by each doctor are listed on the Doctors page. Look for English in their profiles."],
      ["Where do my form details go?","This demo checks the form in your browser. Your details are never saved or sent to an organization."]],
    missing:"We can’t find that page.", lost:"The link may have changed or the address may contain a typo.", back:"Back to home",
    demo:"Student project. The clinic and doctors are fictional. No real appointments are made.",
    plan:"Plan a visit", dept:"Department and doctor", day:"Date", time:"Time", summary:"View summary", edit:"Edit selection",
    confirm:"Appointment summary", notice:"This is a demo. Your chosen time will not be reserved.", done:"Done", see:"View profile",
    expanded:"Open menu", collapse:"Close menu", select:"Choose a department", doctor:"Doctor"
  }
};
