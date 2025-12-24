import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Simple translations inline for this demo
const resources = {
  ru: {
    translation: {
      nav: {
        services: "Услуги",
        process: "Процесс",
        faq: "FAQ",
        contacts: "Контакты",
      },
      hero: {
        title: "Польская рабочая виза D для водителей из Беларуси",
        subtitle: "Профессиональные визовые консультации для водителей категорий C / CE. Помогаем разобраться в требованиях и подготовить документы правильно.",
        cta: "Получить консультацию",
        disclaimer: "* Мы оказываем исключительно консультационные услуги",
      },
      trust: {
        title: "Почему нам доверяют",
        item1: "Только визовые вопросы",
        desc1: "Мы не занимаемся трудоустройством, мы эксперты в визах.",
        item2: "Понимание специфики",
        desc2: "Знаем все нюансы подачи для водителей C/CE.",
        item3: "Честные консультации",
        desc3: "Говорим прямо о рисках и сроках.",
      },
      audience: {
        title: "Для кого наши услуги",
        item1: "Водителям C / CE из Беларуси",
        item2: "С кодом 95 и без",
        item3: "Подающим документы самостоятельно",
        item4: "Тем, кто хочет избежать отказа",
      },
      services: {
        title: "Наши услуги",
        desc: "Мы сопровождаем вас на каждом этапе получения визы.",
        s1: "Анализ документов",
        s3: "Бронирование даты",
        s4: "Сопровождение подачи",
      },
      process: {
        title: "Как мы работаем",
        step1: "Консультация",
        step2: "Сбор документов",
        step3: "Запись на подачу",
        step4: "Подача документов",
        step5: "Получение визы",
      },
      form: {
        title: "Оставьте заявку",
        subtitle: "Заполните форму, и мы свяжемся с вами для бесплатной первичной консультации.",
        name: "Ваше имя",
        phone: "Телефон (Viber/WhatsApp/Telegram)",
        city: "Город проживания",
        category: "Категория прав",
        comment: "Комментарий (необязательно)",
        submit: "Отправить заявку",
        submitting: "Отправка...",
      },
      footer: {
        rights: "Все права защищены.",
        privacy: "Политика конфиденциальности",
        legal: "Правовая информация",
        disclaimer: "Данный сайт не является официальным сайтом посольства Польши. Мы частная консалтинговая компания.",
        callUs: "Позвоните нам",
        phone: "+375 29 177 74 46"
      },
      contact: {
        ready: "Готовы начать оформление?",
        subtitle: "Не теряйте время на изучение сложных правил. Доверьте бумажную работу профессионалам, а сами готовьтесь к рейсу.",
        callUs: "Позвоните нам",
        messengers: "Мессенджеры",
        platforms: "Viber, WhatsApp, Telegram",
        anytime: "Пишите в любое время"
      },
      faq: {
        title: "Частые вопросы",
        q1: "Нужен ли Код 95 для визы?",
        a1: "Да, для получения рабочей визы водителю чаще всего требуется приглашение и подтверждение квалификации (Код 95 или курс на него).",
        q2: "Какие сроки оформления?",
        a2: "Сроки зависят от наличия свободных дат в визовом центре. Обычно процесс занимает от 2 до 4 недель.",
        q3: "Есть ли гарантия получения визы?",
        a3: "Решение о выдаче визы принимает только консул. Мы гарантируем правильность оформления документов, что сводит риск отказа к минимуму."
      },
      common: {
        experience: "Опыт 5+ лет",
        helped: "Мы помогли сотням водителей получить визы без лишних нервов.",
        companyDesc: "Профессиональная визовая поддержка для водителей-международников. Работаем официально, честно и прозрачно.",
        services_list: {
          s1: "Рабочая виза D",
          s2: "Запись в ВЦ",
          s3: "Страхование",
          s4: "Анкетирование"
        }
      }
    }
  },
  by: {
    translation: {
      nav: {
        services: "Паслугі",
        process: "Працэс",
        faq: "FAQ",
        contacts: "Кантакты",
      },
      hero: {
        title: "Польская рабочая віза D для кіроўцаў з Беларусі",
        subtitle: "Прафесійныя візавыя кансультацыі для кіроўцаў катэгорый C / CE. Дапамагаем разабрацца ў патрабаваннях і падрыхтаваць дакументы.",
        cta: "Атрымаць кансультацыю",
        disclaimer: "* Мы аказваем выключна кансультацыйныя паслугі",
      },
      trust: {
        title: "Чаму нам давяраюць",
        item1: "Толькі візавыя пытанні",
        desc1: "Мы не займаемся працаўладкаваннем, мы эксперты ў візах.",
        item2: "Разуменне спецыфікі",
        desc2: "Ведаем усе нюансы падачы для кіроўцаў C/CE.",
        item3: "Шчырыя кансультацыі",
        desc3: "Гаворым прама пра рызыкі і тэрміны.",
      },
      audience: {
        title: "Для каго нашы паслугі",
        item1: "Кіроўцам C / CE з Беларусі",
        item2: "З кодам 95 і без",
        item3: "Падаючым дакументы самастойна",
        item4: "Тым, хто хоча пазбегнуць адмовы",
      },
      services: {
        title: "Нашы паслугі",
        desc: "Мы суправаджаем вас на кожным этапе атрымання візы.",
        s1: "Аналіз дакументаў",
        s3: "Браніраванне даты",
        s4: "Суправаджэнне падачы",
      },
      process: {
        title: "Як мы працуем",
        step1: "Кансультацыя",
        step2: "Збор дакументаў",
        step3: "Запіс на падачу",
        step4: "Падача дакументаў",
        step5: "Атрыманне візы",
      },
      form: {
        title: "Пакіньце заяўку",
        subtitle: "Запоўніце форму, і мы звяжамся з вамі для бясплатнай першаснай кансультацыі.",
        name: "Ваша імя",
        phone: "Тэлефон (Viber/WhatsApp/Telegram)",
        city: "Горад пражывання",
        category: "Катэгорыя правоў",
        comment: "Каментар (неабавязкова)",
        submit: "Адправіць заяўку",
        submitting: "Адпраўка...",
      },
      footer: {
        rights: "Усе правы абаронены.",
        privacy: "Палітыка прыватнасці",
        legal: "Прававая інфармацыя",
        disclaimer: "Гэты сайт не з'яўляецца афіцыйным сайтам пасольства Польшчы. Мы прыватная кансалтынгавая кампанія.",
        callUs: "Звяніце нам",
        phone: "+375 29 177 74 46"
      },
      contact: {
        ready: "Готавы пачаць афармленне?",
        subtitle: "Не мешкайце на вывучэнні складаных правіл. Давяръце паперну работу прафесіяналам, а самі гатуйцеся да рейса.",
        callUs: "Звяніце нам",
        messengers: "Мессенджеры",
        platforms: "Viber, WhatsApp, Telegram",
        anytime: "Пішыце ў любы час"
      },
      faq: {
        title: "Часта задаваемыя пытанні",
        q1: "Патрэбен ці код 95 для візы?",
        a1: "Так, для атрымання рабочай візы кіроўцу часцей за ўсё патрабуецца запрашэнне і пацвярджэнне кваліфікацыі (Код 95 або курс да яго).",
        q2: "Какія сроки афармлення?",
        a2: "Сроки залежаць ад наяўнасці свабодных дат у візавым центры. Звычайна працэс займае ад 2 да 4 тыдняў.",
        q3: "Ёсць ці гарантыя атрымання візы?",
        a3: "Рашэнне аб выданні візы прымае толькі консул. Мы гарантуем дакладнасць афармлення дакументаў, што зніжае рызыку адмовы да мінімуму."
      },
      common: {
        experience: "Досвед 5+ гадоў",
        helped: "Мы дапамаглі сотням кіроўцаў атрымаць візы без зайвых нервоў.",
        companyDesc: "Прафесійная візавая падтрымка для водікаў-міжнародніцаў. Працуем афіцыйна, чесна і прозра.",
        services_list: {
          s1: "Рабочая віза D",
          s2: "Запіс ў ВЦ",
          s3: "Страхаванне",
          s4: "Анкетаванне"
        }
      }
    }
  },
  pl: {
    translation: {
      nav: {
        services: "Usługi",
        process: "Proces",
        faq: "FAQ",
        contacts: "Kontakt",
      },
      hero: {
        title: "Polska wiza pracownicza D dla kierowców z Białorusi",
        subtitle: "Profesjonalne konsultacje wizowe dla kierowców kategorii C / CE. Pomagamy zrozumieć wymagania i poprawnie przygotować dokumenty.",
        cta: "Uzyskaj konsultację",
        disclaimer: "* Świadczymy wyłącznie usługi doradcze",
      },
      trust: {
        title: "Dlaczego nam ufają",
        item1: "Tylko kwestie wizowe",
        desc1: "Nie zajmujemy się rekrutacją, jesteśmy ekspertami wizowymi.",
        item2: "Zrozumienie specyfiki",
        desc2: "Znamy wszystkie niuanse składania wniosków dla kierowców C/CE.",
        item3: "Uczciwe konsultacje",
        desc3: "Mówimy wprost o ryzyku i terminach.",
      },
      audience: {
        title: "Dla kogo są nasze usługi",
        item1: "Kierowcom C / CE z Białorusi",
        item2: "Z kodem 95 i bez",
        item3: "Składającym dokumenty samodzielnie",
        item4: "Tym, którzy chcą uniknąć odmowy",
      },
      services: {
        title: "Nasze usługi",
        desc: "Towarzyszymy Ci na każdym etapie uzyskiwania wizy.",
        s1: "Analiza dokumentów",
        s3: "Rezerwacja terminu",
        s4: "Wsparcie przy składaniu",
      },
      process: {
        title: "Jak pracujemy",
        step1: "Konsultacja",
        step2: "Zbiór dokumentów",
        step3: "Rezerwacja wizyty",
        step4: "Złożenie wniosku",
        step5: "Otrzymanie wizy",
      },
      form: {
        title: "Zostaw zgłoszenie",
        subtitle: "Wypełnij formularz, a skontaktujemy się z Tobą w celu bezpłatnej wstępnej konsultacji.",
        name: "Twoje imię",
        phone: "Telefon (Viber/WhatsApp/Telegram)",
        city: "Miasto zamieszkania",
        category: "Kategoria prawa jazdy",
        comment: "Komentarz (opcjonalnie)",
        submit: "Wyślij zgłoszenie",
        submitting: "Wysyłanie...",
      },
      footer: {
        rights: "Wszelkie prawa zastrzeżone.",
        privacy: "Polityka prywatności",
        legal: "Informacje prawne",
        disclaimer: "Ta strona nie jest oficjalną stroną ambasady RP. Jesteśmy prywatną firmą konsultingową.",
        callUs: "Zadzwoń do nas",
        phone: "+375 29 177 74 46"
      },
      contact: {
        ready: "Gotowy do rozpoczęcia wniosku?",
        subtitle: "Nie marnuj czasu na badanie skomplikowanych reguł. Powierz pracę papierową profesjonalistom, a sam się przygotuj do jazdy.",
        callUs: "Zadzwoń do nas",
        messengers: "Messenger",
        platforms: "Viber, WhatsApp, Telegram",
        anytime: "Napisz w dowolnym momencie"
      },
      faq: {
        title: "Często zadawane pytania",
        q1: "Czy potrzebny kod 95 do wizy?",
        a1: "Tak, aby uzyskać wizę roboczą, kierowcy często potrzebują zaproszenia i potwierdzenia kwalifikacji (kod 95 lub kurs do niego).",
        q2: "Jakie są terminy оформления?",
        a2: "Terminy zależą od dostępnych dat w centrum wizowym. Zwykle proces zajmuje od 2 do 4 tygodni.",
        q3: "Czy istnieje gwarancja otrzymania wizy?",
        a3: "Decyzję o wydaniu wizy podejmuje tylko konsul. Gwarantujemy prawidłowość dokumentów, co minimalizuje ryzyko odmowy."
      },
      common: {
        experience: "Doświadczenie 5+ lat",
        helped: "Pomogliśmy setkom kierowców uzyskać wizy bez dodatkowych nerwów.",
        companyDesc: "Profesjonalne wsparcie wizowe dla międzynarodowych kierowców. Pracujemy oficjalnie, uczciwie i transparentnie.",
        services_list: {
          s1: "Wiza pracownicza D",
          s2: "Zapis do ośrodka wizowego",
          s3: "Ubezpieczenie",
          s4: "Ankietowanie"
        }
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "ru", 
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
