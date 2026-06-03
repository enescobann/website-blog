const translations = {
  tr: {
    navAbout: "Hakkımda",
    navProjects: "Projeler",
    navContact: "İletişim",
    titleAbout: "Hakkımda",
    titleProjects: "Projelerim",
    titleContact: "İletişim",

    // index.html
    aboutTitle: "Ben Kimim?",
    aboutDesc: "Ben Enes. Süleyman Demirel Üniversitesi, Bilgisayar Mühendisliği 3. sınıf öğrencisiyim.",
    techTitle: "Neler İle Uğraşıyorum?",
    techDesc: "Ana odağım yapay zeka. Makine öğrenmesi ile modeller geliştirmek, derin öğrenme ile nöral ağlar eğitmek, LLM kurcalamak zevk aldığım şeylerden birkaç tanesi...",
    socialTitle: "Başka?",
    socialDesc: "Sadece teknik projeler ile yetinmiyorum. Öğrenci topluluklarında aktif roller alarak sorumluluk bilincimi ve sosyal becerilerimi geliştiriyorum.",

    // projects.html
    projectsTitle: "Projelerim",
    project1Title: "Teknofest 2024 - Ulaşımda Yapay Zeka",
    project1Desc: "Hava araçları için yapay zeka görüntü işleme ve haritalandırma sistemleri kullanılarak sürüş destek sistemi geliştirilmesi. Proje, Teknofest'in yönergeleri doğrultusunda, hava araçlarına rehberlik edecek bir görüntü işleme sistemi olacak şekilde geliştirildi. İki parçadan oluşuyor; nesne tespit modülü ve konum takip modülü. ",
    project2Title: "Teknofest 2025 - Turizmde Yapay Zeka",
    project2Desc: "Büyük Dil Modelleri kullanılarak hazırlanan yapay zeka turizm rehberi projesi. Proje, sanal gerçeklik ile yapay zekanın birleştirilmesi ile inandırıcılığı yüksek simülasyonlar hazırlamak için oluşturuldu. 3 temel unsur üzerine inşa edildi. Kask üzerinde çalışacak lightweight bir text-2-speech model, host cihazda çalışacak Türkçe bir LLM ve LLM'e bulunduğu senaryoda rehberlik edecek vector hafızası.",
    project3Title: "Sağlıkta Yapay Zeka",
    project3Desc: "İstatistiksel ve makine öğrenmesi yöntemleri kullanılarak sayısal sağlık verilerinin analiz edilmesi ve anlamlı sonuşlar çıkarılması. Proje, sağlık verilerinin sıradan insanlar tarafından da yorumlanabilmesine yardımcı olmak için, serbest bir amaç doğrultusunda geliştirildi. Yüklenen sağlık versisi önce regresyon modelleri ile analiz edilip, classifier modelleri yardımı ile çeşitli tanılar ile eşleştiriliyor. Ardınan sonuç, bir LLM vasıtası ile yorumlatılıyor.",
    project4Title: "BAVRA",
    project4Desc: "Anonim için geliştirilen bir veri analiz ve raporlama aracı. Verileri listeler, filtreler, istatistiksel analizler yapar ve grafiklerini oluşturur. İstenilen formatlarda çıktı raporları oluşturur.",
    project5Title: "ADA",
    project5Desc: "Anket verilerini analiz eden bir yapay zeka asistanı. Sayısal ve sayısal olmayan veriler manuel olarak analiz edilir ve LLM'e sunulur. LLM bu verileri yorumlar ve önceden belirtilmiş formata uygulanması için JSON formatında çıktılar verir. ",
    project6Title: "Çeşitli Oyun Projeleri",
    project6Desc: "Kendi ekibimiz ile geliştirdiğimiz oyunların mekanikleri, yapay zekaları, bu yapay zekalar için state machine'ler gibi elementlerin geliştirilmesi. ",
    project7Title: "Mloom",
    project7Desc: "LLM ve makine öğrenmesi boru hatlarınızı (pipeline) takip etmek, izlemek ve koordine etmek için bir PyPI aracı. Maksimum gözlemlenebilirlik ile sadeliğe ve minimum uygulama eforuna odaklanır.\n\nProjenin temel amacı, bağımsız geliştiriciler ve araştırmacılar için endüstri standardı LLMOps araçlarına hafif bir alternatif geliştirmektir.",

    // contact.html
    contactTitle: "İletişim"
  },
  en: {
    navAbout: "About Me",
    navProjects: "Projects",
    navContact: "Contact",
    titleAbout: "About Me",
    titleProjects: "My Projects",
    titleContact: "Contact",

    // index.html
    aboutTitle: "Who am I?",
    aboutDesc: "I'm Enes. I am a 3rd-year Computer Engineering student at Suleyman Demirel University.",
    techTitle: "What do I do?",
    techDesc: "My main focus is AI. Developing models with machine learning, training neural networks with deep learning, and tinkering with LLMs are a few of the things I enjoy...",
    socialTitle: "What else?",
    socialDesc: "I don't just settle for technical projects. I also develop my sense of responsibility and social skills by taking active roles in student communities.",

    // projects.html
    projectsTitle: "My Projects",
    project1Title: "Teknofest 2024 - AI in Transportation",
    project1Desc: "Development of a driving support system for aircraft using AI image processing and mapping. The project was developed as an image processing system to guide aircraft in accordance with Teknofest guidelines. It consists of two parts: object detection module and location tracking module.",
    project2Title: "Teknofest 2025 - AI in Tourism",
    project2Desc: "An AI tourism guide project prepared using Large Language Models. Built to create highly credible simulations by combining virtual reality and AI. Based on 3 main elements: a lightweight text-to-speech model running on a headset, a Turkish LLM on the host device, and vector memory to guide the LLM in its current scenario.",
    project3Title: "AI in Healthcare",
    project3Desc: "Analyzing numerical health data using statistical and machine learning methods and extracting meaningful results. Developed to help ordinary people interpret health data. Uploaded data is first analyzed with regression models, matched with diagnoses using classifier models, and the result is interpreted via an LLM.",
    project4Title: "BAVRA",
    project4Desc: "A data analysis and reporting tool developed anonymously. It lists, filters, performs statistical analysis, and creates charts of data. Generates output reports in desired formats.",
    project5Title: "ADA",
    project5Desc: "An AI assistant that analyzes survey data. Numerical and non-numerical data is manually analyzed and presented to the LLM. The LLM interprets this data and outputs it in JSON format to be applied to a predefined format.",
    project6Title: "Various Game Projects",
    project6Desc: "Development of game mechanics, AI, and state machines for these AIs in games developed with our own team.",
    project7Title: "Mloom",
    project7Desc: "A PyPI tool for tracking, monitoring and orchestrating your LLM and machine learning pipelines. Focuses on simplicity and minimum implementation effort with maximum observability.\n\nThe project's main goal is to develop a lightweight alternative to industry-standard LLMOps tools for independent developers and researchers.",

    // contact.html
    contactTitle: "Contact"
  }
};
