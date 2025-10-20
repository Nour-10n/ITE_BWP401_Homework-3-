// EventsGuide JavaScript functionality
// Hero slides data
const heroSlides = [
    {
        en: {
            title: "Discover Extraordinary Experiences",
            description: "Explore curated events, workshops, and cultural experiences that inspire and connect communities.",
            buttonText: "Explore Events",
            alt: "People enjoying outdoor festival"
        },
        ar: {
            title: "اكتشف تجارب استثنائية",
            description: "استكشف الفعاليات المختارة وورش العمل والتجارب الثقافية التي تلهم وتوصل المجتمعات.",
            buttonText: "استكشف الفعاليات",
            alt: "أشخاص يستمتعون بمهرجان خارجي"
        },
        buttonLink: "events.html",
        image: "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg"
    },
    {
        en: {
            title: "Immerse in Arts & Culture",
            description: "From gallery openings to live performances, discover events that celebrate creativity and artistic expression.",
            buttonText: "Explore Culture",
            alt: "Art gallery exhibition"
        },
        ar: {
            title: "انغمس في الفنون والثقافة",
            description: "من افتتاح المعارض إلى العروض الحية، اكتشف الفعاليات التي تحتفل بالإبداع والتعبير الفني.",
            buttonText: "استكشف الثقافة",
            alt: "معرض فني"
        },
        buttonLink: "events.html?category=culture",
        image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg"
    },
    {
        en: {
            title: "Connect Through Active Living",
            description: "Join fitness challenges, outdoor adventures, and sports events that bring people together through movement.",
            buttonText: "Get Active",
            alt: "Group fitness activity"
        },
        ar: {
            title: "تواصل من خلال الحياة النشطة",
            description: "انضم إلى تحديات اللياقة البدنية والمغامرات الخارجية والفعاليات الرياضية التي تجمع الناس من خلال الحركة.",
            buttonText: "كن نشطًا",
            alt: "نشاط لياقة جماعي"
        },
        buttonLink: "events.html?category=sports",
        image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg"
    }
];

// Categories data
// Categories data
const categories = [
    {
        name: "category.music",
        icon: "fas fa-music",
        link: "events.html?category=music"
    },
    {
        name: "category.culture",
        icon: "fas fa-theater-masks",
        link: "events.html?category=culture"
    },
    {
        name: "category.sports",
        icon: "fas fa-football-ball",
        link: "events.html?category=sports"
    },
    {
        name: "category.family",
        icon: "fas fa-users",
        link: "events.html?category=family"
    },
    {
        name: "category.food",
        icon: "fas fa-utensils",
        link: "events.html?category=food"
    },
    {
        name: "category.business",
        icon: "fas fa-briefcase",
        link: "events.html?category=business"
    }
];

// Sample events data
const eventsData = [
    {
        id: 1,
        category: "music",
        date: "2025-01-15",
        time: "6:00 PM",
        image: "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg",
        price: "$45-85",
        gallery: [
            "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg",
            "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg",
            "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg"
        ],
        en: {
            title: "Sunset Jazz & Wine Festival",
            shortDescription: "An elegant evening of jazz music paired with premium wines and gourmet food.",
            fullDescription: "Experience the perfect blend of smooth jazz and fine wine at our premier outdoor festival. Featuring Grammy-nominated artists, local jazz ensembles, and a curated selection of wines from regional vineyards. The evening includes gourmet food pairings, sunset views, and an intimate atmosphere perfect for music lovers.",
            location: "Riverside Amphitheater",
            organizer: "Riverside Cultural Foundation",
            website: "www.sunsetjazzfest.com"
        },
        ar: {
            title: "مهرجان الجاز والنبيذ عند الغروب",
            shortDescription: "أمسية راقية لموسيقى الجاز مع أفضل أنواع النبيذ والطعام الفاخر.",
            fullDescription: "جرب المزج المثالي بين الجاز الناعم والنبيذ الفاخر في مهرجاننا الخارجي الأول. يضم فنانين مرشحين لجائزة جرامي، وفرق جاز محلية، ومجموعة مختارة من النبيذ من كروم المنطقة. تشمل الأمسية مأكولات فاخرة، ومناظر الغروب، وأجواء حميمة مثالية لعشاق الموسيقى.",
            location: "مسرح ريفرسايد",
            organizer: "مؤسسة ريفرسايد الثقافية",
            website: "www.sunsetjazzfest.com"
        }
    },
    {
        id: 2,
        category: "culture",
        date: "2025-01-18",
        time: "11:00 AM",
        image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg",
        price: "$20",
        gallery: [
            "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg",
            "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg",
            "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg"
        ],
        en: {
            title: "Digital Art Revolution",
            shortDescription: "Explore the intersection of technology and creativity in this immersive digital art experience.",
            fullDescription: "Step into the future of artistic expression with interactive digital installations, VR art experiences, and AI-generated masterpieces. This groundbreaking exhibition features works from pioneering digital artists who are reshaping how we experience and create art in the 21st century.",
            location: "Innovation Arts Center",
            organizer: "Digital Arts Collective",
            website: "www.digitalartsrevolution.com"
        },
        ar: {
            title: "ثورة الفن الرقمي",
            shortDescription: "استكشف تقاطع التكنولوجيا والإبداع في هذه التجربة الفنية الرقمية الغامرة.",
            fullDescription: "خطوة نحو مستقبل التعبير الفني مع التركيبات الرقمية التفاعلية وتجارب الفن بالواقع الافتراضي والتحف الفنية المولدة بالذكاء الاصطناعي. يضم هذا المعرض الرائد أعمالًا لفناني الرقمية الرواد الذين يعيدون تشكيل طريقة تجربتنا وخلقنا للفن في القرن الحادي والعشرين.",
            location: "مركز الابتكار للفنون",
            organizer: "المجموعة الفنية الرقمية",
            website: "www.digitalartsrevolution.com"
        }
    },
    {
        id: 3,
        category: "food",
        date: "2025-01-22",
        time: "12:00 PM",
        image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg",
        price: "Free Entry",
        gallery: [
            "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg",
            "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
            "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg"
        ],
        en: {
            title: "Global Street Food Carnival",
            shortDescription: "A vibrant celebration of authentic street food from 25 countries with live entertainment.",
            fullDescription: "Experience the world's most beloved street foods in one incredible location. From Korean BBQ tacos to Italian arancini, Thai pad thai to Mexican elotes - taste authentic flavors prepared by immigrant chefs and local food artisans. Features live music, cultural performances, and cooking demonstrations throughout the day.",
            location: "Harbor Front Plaza",
            organizer: "Global Culinary Network",
            website: "www.streetfoodcarnival.org"
        },
        ar: {
            title: "كرنفال الطعام العالمي",
            shortDescription: "احتفال نابض بالحياة بالطعام الحقيقي من 25 دولة مع ترفيه حي.",
            fullDescription: "جرب أشهر أطعمة الشوارع في العالم في مكان واحد مذهل. من التاكو الكوري المشوي إلى الأرانشيني الإيطالي، والباد تاي التايلاندي إلى الإلوتس المكسيكي - تذوق النكهات الأصيلة المحضرة من قبل الطهاة المهاجرين والحرفيين الغذائيين المحليين. يتميز بالموسيقى الحية والعروض الثقافية وعروض الطهي طوال اليوم.",
            location: "ساحة هاربور فرونت",
            organizer: "الشبكة العالمية للطهي",
            website: "www.streetfoodcarnival.org"
        }
    },
    {
        id: 4,
        category: "sports",
        date: "2025-01-25",
        time: "7:00 AM",
        image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg",
        price: "$35-65",
        gallery: [
            "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg",
            "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg",
            "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg"
        ],
        en: {
            title: "Coastal Trail Challenge",
            shortDescription: "Scenic running and hiking challenge along the beautiful coastal trail system.",
            fullDescription: "Experience breathtaking ocean views while challenging yourself on our coastal trail system. Choose from 5K fun run, 10K trail run, or 21K coastal challenge. The route features stunning cliff-top paths, beach sections, and forest trails. Includes post-race beach BBQ, live music, and eco-friendly finisher medals made from recycled ocean plastic.",
            location: "Pacific Coast Trail",
            organizer: "Coastal Athletics Club",
            website: "www.coastaltrailchallenge.com"
        },
        ar: {
            title: "تحدي الساحل",
            shortDescription: "تحدي الجري والتنزه عبر نظام المسارات الساحلية الجميلة.",
            fullDescription: "جرب مناظر المحيط المذهلة أثناء تحدي نفسك في نظام المسارات الساحلية لدينا. اختر من سباق 5 كيلومترات للمتعة، أو سباق 10 كيلومترات على الطرق الوعرة، أو تحدي 21 كيلومترًا ساحليًا. يتميز المسار بمسارات خلابة على قمة المنحدرات وأقسام الشاطئ ومسارات الغابات. يشمل حفلة شواء على الشاطئ بعد السباق وموسيقى حية وميداليات صديقة للبيئة مصنوعة من البلاستيك المعاد تدويره من المحيط.",
            location: "مسار الساحل الباسيفيكي",
            organizer: "نادي الساحل الرياضي",
            website: "www.coastaltrailchallenge.com"
        }
    },
    {
        id: 5,
        category: "family",
        date: "2025-01-28",
        time: "10:00 AM",
        image: "https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg",
        price: "Free",
        gallery: [
            "https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg",
            "https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg",
            "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg"
        ],
        en: {
            title: "Adventure Family Festival",
            shortDescription: "An action-packed day of outdoor adventures and family bonding activities.",
            fullDescription: "Create lasting memories with exciting outdoor adventures for the whole family! Features zip-lining, rock climbing walls, treasure hunts, nature crafts, and team challenges. Professional guides ensure safety while families explore together. Includes picnic lunch, live entertainment, and take-home adventure kits for kids.",
            location: "Adventure Park",
            organizer: "Adventure Family Network",
            website: "www.adventurefamilyfest.com"
        },
        ar: {
            title: "مهرجان المغامرات العائلي",
            shortDescription: "يوم حافل بالمغامرات الخارجية وأنشطة الترابط العائلي.",
            fullDescription: "اصنع ذكريات دائمة مع مغامرات خارجية مثيرة للعائلة بأكملها! يتميز بالتزلق بالحبال، وجدران تسلق الصخور، والبحث عن الكنوز، وحرف الطبيعة، وتحديات الفريق. يضمن المرشدون المحترفون السلامة بينما تستكشف العائلات معًا. يشمل غداء نزهة، وترفيه حي، ومعدات مغامرة للأطفال ل带走.",
            location: "منتزه المغامرات",
            organizer: "شبكة المغامرات العائلية",
            website: "www.adventurefamilyfest.com"
        }
    },
    {
        id: 6,
        category: "business",
        date: "2025-01-10",
        time: "9:00 AM",
        image: "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg",
        price: "$199",
        gallery: [
            "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg",
            "https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg",
            "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
        ],
        en: {
            title: "Tech Conference 2025",
            shortDescription: "Annual technology conference featuring industry leaders and innovations.",
            fullDescription: "Join tech professionals, entrepreneurs, and innovators for a day of learning and networking. Keynote speakers from major tech companies, breakout sessions on AI, blockchain, and cybersecurity. Startup showcase and career fair included.",
            location: "Convention Center",
            organizer: "Tech Valley Association",
            website: "www.techconf.org"
        },
        ar: {
            title: "مؤتمر التكنولوجيا 2025",
            shortDescription: "المؤتمر التكنولوجي السنوي الذي يضم قادة الصناعة والابتكارات.",
            fullDescription: "انضم إلى محترفي التكنولوجيا ورجال الأعمال والمبتكرين ليوم من التعلم والتواصل. متحدثون رئيسيون من شركات التكنولوجيا الكبرى، وجلسات نقاشية حول الذكاء الاصطناعي، والبلوك تشين، والأمن السيبراني. يتضمن عرضًا للشركات الناشئة ومعرضًا وظيفيًا.",
            location: "مركز المؤتمرات",
            organizer: "جمعية وادي التكنولوجيا",
            website: "www.techconf.org"
        }
    },
    {
        id: 7,
        category: "music",
        date: "2025-01-12",
        time: "8:00 PM",
        image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
        price: "$35-75",
        gallery: [
            "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
            "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg",
            "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg"
        ],
        en: {
            title: "Rock Concert Night",
            shortDescription: "High-energy rock concert featuring local and international bands.",
            fullDescription: "Get ready to rock! This electrifying concert features three amazing bands performing their greatest hits and new material. From classic rock to modern alternative, this night promises non-stop energy and unforgettable performances. VIP packages include meet and greet opportunities.",
            location: "City Arena",
            organizer: "Rock City Productions",
            website: "www.rockcityproductions.com"
        },
        ar: {
            title: "ليلة حفل الروك",
            shortDescription: "حفل روك عالي الطاقة يضم فرق محلية ودولية.",
            fullDescription: "استعد للروك! يضم هذا الحفل المذهل ثلاث فرق مذهلة تؤدي أعظم أغانيها وموادها الجديدة. من الروك الكلاسيكي إلى البديل الحديث، تعد هذه الليلة بطاقة لا تتوقف وعروض لا تُنسى. تشمل حزم VIP فرص للقاء والتقاط الصور.",
            location: "ساحة المدينة",
            organizer: "إنتاجات روك سيتي",
            website: "www.rockcityproductions.com"
        }
    },
    {
        id: 8,
        category: "culture",
        date: "2025-01-15",
        time: "2:00 PM",
        image: "https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg",
        price: "$45",
        gallery: [
            "https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg",
            "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg",
            "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
        ],
        en: {
            title: "Photography Workshop",
            shortDescription: "Learn professional photography techniques from expert photographers.",
            fullDescription: "Master the art of photography in this comprehensive workshop. Learn about composition, lighting, editing, and storytelling through images. Suitable for beginners and intermediate photographers. Bring your camera or smartphone - all equipment levels welcome.",
            location: "Community Center",
            organizer: "Creative Arts Society",
            website: "www.creativeartssociety.org"
        },
        ar: {
            title: "ورشة التصوير الفوتوغرافي",
            shortDescription: "تعلم تقنيات التصوير الفوتوغرافي المحترفة من مصورين خبراء.",
            fullDescription: "أتقن فن التصوير الفوتوغرافي في هذه الورشة الشاملة. تعلم عن التكوين، والإضاءة، والتحرير، وسرد القصص من خلال الصور. مناسب للمبتدئين والمصورين المتوسطين. أحضر كاميرتك أو هاتفك الذكي - جميع مستويات المعدات مرحب بها.",
            location: "مركز المجتمع",
            organizer: "جمعية الفنون الإبداعية",
            website: "www.creativeartssociety.org"
        }
    },
    {
        id: 9,
        category: "sports",
        date: "2025-01-18",
        time: "10:00 AM",
        image: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg",
        price: "$25 per team",
        gallery: [
            "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg",
            "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg",
            "https://images.pexels.com/photos/2526878/pexels-photo-2526878.jpeg"
        ],
        en: {
            title: "Basketball Tournament",
            shortDescription: "Annual community basketball tournament for all age groups.",
            fullDescription: "Join the excitement of our annual basketball tournament! Categories for youth, adults, and seniors. Teams compete for trophies and prizes. Registration includes tournament t-shirt and refreshments. Spectators welcome - food trucks and entertainment throughout the day.",
            location: "Sports Complex",
            organizer: "City Sports League",
            website: "www.citysportsleague.com"
        },
        ar: {
            title: "بطولة كرة السلة",
            shortDescription: "بطولة كرة السلة المجتمعية السنوية لجميع الفئات العمرية.",
            fullDescription: "انضم إلى الإثارة في بطولة كرة السلة السنوية لدينا! فئات للشباب والكبار وكبار السن. تتنافس الفرق على الكؤوس والجوائز. يشمل التسجيل قميص البطولة والمرطبات. المشاهدون مرحب بهم - شاحنات الطعام والترفيه طوال اليوم.",
            location: "المجمع الرياضي",
            organizer: "دوري المدينة الرياضي",
            website: "www.citysportsleague.com"
        }
    },
    {
        id: 10,
        category: "family",
        date: "2025-01-20",
        time: "3:00 PM",
        image: "https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg",
        price: "$12-18",
        gallery: [
            "https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg",
            "https://images.pexels.com/photos/1720186/pexels-photo-1720186.jpeg",
            "https://images.pexels.com/photos/1497394/pexels-photo-1497394.jpeg"
        ],
        en: {
            title: "Children's Theater Show",
            shortDescription: "Magical theater performance designed especially for children and families.",
            fullDescription: "Bring your little ones to this enchanting theater performance! Professional actors bring beloved fairy tales to life with colorful costumes, catchy songs, and interactive elements. Perfect for ages 3-12, but the whole family will enjoy this magical experience.",
            location: "Municipal Theater",
            organizer: "Children's Theater Company",
            website: "www.childrenstheater.org"
        },
        ar: {
            title: "عرض مسرح الأطفال",
            shortDescription: "عرض مسرحي سحري مصمم خصيصًا للأطفال والعائلات.",
            fullDescription: "أحضر أطفالك الصغار إلى هذا العرض المسرحي الساحر! يجلب الممثلون المحترفون حكايات الخيال المحبوبة إلى الحياة بأزياء ملونة وأغاني جذابة وعناصر تفاعلية. مثالي للأعمار من 3 إلى 12 سنة، لكن العائلة بأكملها ستستمتع بهذه التجربة السحرية.",
            location: "المسرح البلدي",
            organizer: "شركة مسرح الأطفال",
            website: "www.childrenstheater.org"
        }
    },
    {
        id: 11,
        category: "food",
        date: "2025-01-22",
        time: "6:30 PM",
        image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg",
        price: "$65",
        gallery: [
            "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg",
            "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
            "https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg"
        ],
        en: {
            title: "Wine Tasting Evening",
            shortDescription: "Elegant wine tasting featuring local and international selections.",
            fullDescription: "Discover exceptional wines in this sophisticated tasting event. Expert sommeliers guide you through carefully selected wines paired with artisanal cheeses and appetizers. Learn about wine regions, tasting techniques, and food pairings in an intimate setting.",
            location: "Vineyard Restaurant",
            organizer: "Wine Enthusiasts Club",
            website: "www.wineenthusiasts.com"
        },
        ar: {
            title: "أمسية تذوق النبيذ",
            shortDescription: "تذوق نبيذ أنيق يضم خيارات محلية ودولية.",
            fullDescription: "اكتشف نبيذًا استثنائيًا في حدث التذوق المتطور هذا. يرشدك خبراء السوملييه عبر النبيذ المختار بعناية المقترن بالأجبان الحرفية والمقبلات. تعلم عن مناطق النبيذ وتقنيات التذوق ومزاوجة الطعام في جو حميم.",
            location: "مطعم الكرم",
            organizer: "نادي عشاق النبيذ",
            website: "www.wineenthusiasts.com"
        }
    },
    {
        id: 12,
        category: "business",
        date: "2025-01-25",
        time: "1:00 PM",
        image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg",
        price: "Free",
        gallery: [
            "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg",
            "https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg",
            "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg"
        ],
        en: {
            title: "Startup Pitch Competition",
            shortDescription: "Entrepreneurs compete for funding and mentorship opportunities.",
            fullDescription: "Watch innovative startups pitch their ideas to a panel of investors and industry experts. Competing companies will present their business models, market strategies, and growth plans. Networking opportunities, workshops, and prizes for winners. Great for entrepreneurs and investors alike.",
            location: "Innovation Hub",
            organizer: "Entrepreneur Network",
            website: "www.entrepreneurnetwork.org"
        },
        ar: {
            title: "مسابقة عرض الشركات الناشئة",
            shortDescription: "يتنافس رواد الأعمال على فرص التمويل والإرشاد.",
            fullDescription: "شاهد الشركات الناشئة المبتكرة تعرض أفكارها على لجنة من المستثمرين وخبراء الصناعة. ستقدم الشركات المتنافسة نماذج أعمالها واستراتيجيات السوق وخطط النمو. فرص التواصل وورش العمل وجوائز للفائزين. رائع لرواد الأعمال والمستثمرين على حد سواء.",
            location: "مركز الابتكار",
            organizer: "شبكة رجال الأعمال",
            website: "www.entrepreneurnetwork.org"
        }
    },
    {
        id: 13,
        category: "music",
        date: "2025-01-28",
        time: "7:30 PM",
        image: "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
        price: "$25-85",
        gallery: [
            "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
            "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg",
            "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
        ],
        en: {
            title: "Classical Music Concert",
            shortDescription: "Beautiful classical music performed by the city symphony orchestra.",
            fullDescription: "Experience the timeless beauty of classical music with our city symphony orchestra. This evening features masterpieces by Mozart, Beethoven, and Tchaikovsky. The program includes both beloved classics and lesser-known gems, performed by world-class musicians in our acoustically perfect symphony hall.",
            location: "Symphony Hall",
            organizer: "City Symphony Orchestra",
            website: "www.citysymphony.org"
        },
        ar: {
            title: "حفل الموسيقى الكلاسيكية",
            shortDescription: "موسيقى كلاسيكية جميلة تؤديها أوركسترا المدينة السمفونية.",
            fullDescription: "جرب الجمال الخالد للموسيقى الكلاسيكية مع أوركسترا المدينة السمفونية لدينا. تتميز هذه الأمسية بروائع موزارت، بيتهوفن، وتشايكوفسكي. يتضمن البرنامج كلاسيكيات محبوبة وقطع أقل شهرة، تؤديها موسيقيون على مستوى عالمي في قاعة السمفونية ذات الصوتيات المثالية.",
            location: "قاعة السمفونية",
            organizer: "أوركسترا المدينة السمفونية",
            website: "www.citysymphony.org"
        }
    },
    {
        id: 14,
        category: "culture",
        date: "2025-01-30",
        time: "12:00 PM",
        image: "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg",
        price: "Free",
        gallery: [
            "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg",
            "https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg",
            "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
        ],
        en: {
            title: "Street Art Festival",
            shortDescription: "Celebrate urban art with live murals, graffiti, and street performances.",
            fullDescription: "Immerse yourself in the vibrant world of street art! Watch talented artists create live murals, enjoy street performances, and explore interactive art installations. Food trucks, live music, and workshops for all ages. This festival celebrates the creativity and culture of urban art.",
            location: "Arts District",
            organizer: "Urban Arts Collective",
            website: "www.urbanartscollective.com"
        },
        ar: {
            title: "مهرجان فن الشارع",
            shortDescription: "احتفل بالفن الحضري مع جداريات حية، وغرافيتي، وعروض شارع.",
            fullDescription: "انغمس في عالم فن الشارع النابض بالحياة! شاهد فنانين موهوبين يخلقون جداريات حية، واستمتع بعروض الشارع، واستكشف التركيبات الفنية التفاعلية. شاحنات الطعام، وموسيقى حية، وورش عمل لجميع الأعمار. يحتفل هذا المهرجان بالإبداع والثقافة في الفن الحضري.",
            location: "حي الفنون",
            organizer: "المجموعة الفنية الحضرية",
            website: "www.urbanartscollective.com"
        }
    },
    {
        id: 15,
        category: "sports",
        date: "2025-02-02",
        time: "8:00 AM",
        image: "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg",
        price: "$20-35",
        gallery: [
            "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg",
            "https://images.pexels.com/photos/2526878/pexels-photo-2526878.jpeg",
            "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg"
        ],
        en: {
            title: "Cycling Challenge",
            shortDescription: "Scenic cycling event with multiple route options for all fitness levels.",
            fullDescription: "Join fellow cycling enthusiasts for a scenic ride around our beautiful lakeside trail. Multiple route options: 10km family ride, 25km recreational route, and 50km challenge course. Registration includes event jersey, refreshments, and post-ride celebration. Bike rentals available.",
            location: "Lakeside Trail",
            organizer: "Cycling Club United",
            website: "www.cyclingclubunited.com"
        },
        ar: {
            title: "تحدي ركوب الدراجات",
            shortDescription: "حدث ركوب دراجات خلاب مع خيارات مسارات متعددة لجميع مستويات اللياقة.",
            fullDescription: "انضم إلى زملائك من عشاق ركوب الدراجات في رحلة خلابة حول مسار بحيرتنا الجميل. خيارات مسارات متعددة: رحلة عائلية 10 كم، ومسار ترفيهي 25 كم، ودورة تحدي 50 كم. يشمل التسجيل قميص الحدث، والمرطبات، واحتفال ما بعد الرحلة. تأجير الدراجات متاح.",
            location: "مسار البحيرة",
            organizer: "نادي ركوب الدراجات المتحد",
            website: "www.cyclingclubunited.com"
        }
    }
];

// DOM elements
let allEvents = [...eventsData];
let currentEvent = null;
function getLocalizedEvent(event) {
    const isRTL = document.documentElement.dir === 'rtl';
    return event[currentLanguage] || event.en;
}

function updateDynamicContent() {
    // Update hero carousel
    if (document.getElementById('heroCarousel')) {
        loadHeroCarousel();
    }

      if (document.getElementById('eventsCarousel')) {
        loadTopEventsCarousel();
    }
    if (document.getElementById('eventsContainer')) {
        renderEvents(allEvents);
    }
    
    // Update latest events on home page
    if (document.getElementById('latestEvents')) {
        loadLatestEvents();
    }
    // Update events
    if (currentEvent && document.getElementById('eventHeader')) {
        renderEventDetails(currentEvent);
        loadRelatedEvents(currentEvent);
    }
    
    // Update category filter options
    updateCategoryFilter();
}
function updateCategoryFilter() {
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        const options = categoryFilter.querySelectorAll('option');
        options.forEach(option => {
            const value = option.value;
            if (value && translations[currentLanguage][`category.${value}`]) {
                option.textContent = translations[currentLanguage][`category.${value}`];
            } else if (value === '') {
                // Update "All Categories" option
                option.textContent = translations[currentLanguage]['events.allCategories'];
            }
        });
    }
}
// Dark mode functionality
function initializeDarkMode() {
    console.log('Initializing dark mode...');
    const darkModeToggle = document.getElementById('darkModeToggle');
    console.log('Dark mode toggle element:', darkModeToggle);
    
    const savedTheme = localStorage.getItem('theme');
    const currentTheme = savedTheme || 'light';
    console.log('Current theme:', currentTheme);
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateDarkModeButton(currentTheme);
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
}

function toggleDarkMode() {
    console.log('Toggling dark mode...');
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    console.log('Switching from', currentTheme, 'to', newTheme);
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateDarkModeButton(newTheme);
}

function updateDarkModeButton(theme) {
    console.log('Updating dark mode button for theme:', theme);
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        const icon = darkModeToggle.querySelector('i');
        console.log('Dark mode icon element:', icon);
        if (icon) {
            if (theme === 'dark') {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
        }
    } else {
        console.error('Dark mode toggle button not found!');
    }
}

// Event rendering functions
function createEventCard(event, showDetails = true) {
    const localizedEvent = getLocalizedEvent(event);
    const isRTL = document.documentElement.dir === 'rtl';
    const marginClass = isRTL ? 'ms' : 'me';
    
    return `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="card event-card h-100" ${showDetails ? `onclick="goToEventDetails(${event.id})"` : ''}>
                <img src="${event.image}" class="card-img-top" alt="${localizedEvent.title}">
                <div class="card-body d-flex flex-column">
                    <span class="badge bg-primary mb-2 align-self-start">${getTranslatedCategory(event.category)}</span>
                    <h5 class="card-title">${localizedEvent.title}</h5>
                    <p class="card-text flex-grow-1">${localizedEvent.shortDescription}</p>
                    <div class="mt-auto">
                        <small class="text-muted">
                            <i class="fas fa-calendar ${marginClass}-1"></i>${formatDate(event.date)}
                            <i class="fas fa-clock ${isRTL ? 'ms' : 'ms'}-3 ${marginClass}-1"></i>${event.time}
                        </small>
                        <br>
                        <small class="text-muted">
                            <i class="fas fa-map-marker-alt ${marginClass}-1"></i>${localizedEvent.location}
                        </small>
                        ${showDetails ? `
                        <div class="mt-2">
                            <button class="btn btn-outline-primary btn-sm" data-i18n="common.viewDetails">View Details</button>
                        </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getTranslatedCategory(category) {
    const isRTL = document.documentElement.dir === 'rtl';
    const translations = {
        'music': isRTL ? 'موسيقى' : 'MUSIC',
        'culture': isRTL ? 'ثقافة' : 'CULTURE',
        'sports': isRTL ? 'رياضة' : 'SPORTS',
        'family': isRTL ? 'عائلة' : 'FAMILY',
        'food': isRTL ? 'طعام' : 'FOOD',
        'business': isRTL ? 'أعمال' : 'BUSINESS'
    };
    return translations[category] || category.toUpperCase();
}

function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Page-specific initialization
function initializePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    console.log('Initializing page:', currentPage);
    
    switch (currentPage) {
        case 'index.html':
        case '':
        case '/':
            initializeHomePage();
            break;
        case 'events.html':
            initializeEventsPage();
            break;
        case 'event.html':
            initializeEventDetailsPage();
            break;
        case 'contact.html':
            initializeContactPage();
            break;
    }
}

// Home page initialization
function initializeHomePage() {
    console.log('Loading home page components...');
    
    // Add small delay to ensure DOM is fully ready
    setTimeout(() => {
        loadHeroCarousel();
        loadTopEventsCarousel();
        loadCategories();
        loadLatestEvents();
    }, 100);
}

// Load hero carousel
// Load hero carousel
function loadHeroCarousel() {
    const heroContainer = document.getElementById('heroCarousel');
    if (!heroContainer) {
        console.log('Hero container not found');
        return;
    }
    
    console.log('Loading hero carousel...');
    
    const indicators = heroSlides.map((_, index) => 
        `<button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="${index}" ${index === 0 ? 'class="active"' : ''}></button>`
    ).join('');
    
    const slides = heroSlides.map((slide, index) => {
        const isRTL = document.documentElement.dir === 'rtl';
        const localizedSlide = slide[currentLanguage] || slide.en;
        
        return `
            <div class="carousel-item ${index === 0 ? 'active' : ''}">
                <div class="row align-items-center ${isRTL ? 'flex-row-reverse' : ''}">
                    <div class="col-lg-6">
                        <h1 class="display-4 fw-bold mb-4">${localizedSlide.title}</h1>
                        <p class="lead mb-4">${localizedSlide.description}</p>
                        <a href="${slide.buttonLink}" class="btn btn-secondary btn-lg">${localizedSlide.buttonText}</a>
                    </div>
                    <div class="col-lg-6">
                        <img src="${slide.image}" class="img-fluid rounded shadow hero-image" alt="${localizedSlide.alt}">
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    heroContainer.innerHTML = `
        <div class="carousel slide" data-bs-ride="carousel" data-bs-interval="5000">
            <div class="carousel-indicators">
                ${indicators}
            </div>
            <div class="carousel-inner">
                ${slides}
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel .carousel" data-bs-slide="prev">
                <span class="carousel-control-prev-icon"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel .carousel" data-bs-slide="next">
                <span class="carousel-control-next-icon"></span>
                <span class="visually-hidden">Next</span>
            </button>
        </div>
    `;
    
    console.log('Hero carousel loaded successfully');
}

// Load top events carousel
function loadTopEventsCarousel() {
    const eventsContainer = document.getElementById('eventsCarousel');
    if (!eventsContainer) {
        console.log('Events carousel container not found');
        return;
    }
    
    console.log('Loading top events carousel...');
    
    if (!eventsContainer) {
        console.error('Events carousel container not found!');
        return;
    }
    
    const topEvents = allEvents.slice(0, 9); // Get first 9 events
    console.log('Top events to display:', topEvents.length);
    
    const eventsPerSlide = 3;
    const totalSlides = Math.ceil(topEvents.length / eventsPerSlide);
    console.log('Total slides needed:', totalSlides);
    
    const indicators = Array.from({length: totalSlides}, (_, index) => 
        `<button type="button" data-bs-target="#topEventsCarousel" data-bs-slide-to="${index}" ${index === 0 ? 'class="active"' : ''}></button>`
    ).join('');
    
    const slides = [];
    for (let i = 0; i < totalSlides; i++) {
        const slideEvents = topEvents.slice(i * eventsPerSlide, (i + 1) * eventsPerSlide);
        const slideCards = slideEvents.map(event => createEventCard(event)).join('');
        
        slides.push(`
            <div class="carousel-item ${i === 0 ? 'active' : ''}">
                <div class="row">
                    ${slideCards}
                </div>
            </div>
        `);
    }
    
    eventsContainer.innerHTML = `
        <div id="topEventsCarousel" class="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
            <div class="carousel-indicators">
                ${indicators}
            </div>
            <div class="carousel-inner">
                ${slides.join('')}
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#topEventsCarousel" data-bs-slide="prev">
                <span class="carousel-control-prev-icon"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#topEventsCarousel" data-bs-slide="next">
                <span class="carousel-control-next-icon"></span>
                <span class="visually-hidden">Next</span>
            </button>
        </div>
    `;
    
    console.log('Top events carousel loaded successfully');
}

// Load categories
function loadCategories() {
    const categoriesContainer = document.getElementById('categoriesContainer');
    if (!categoriesContainer) {
        console.log('Categories container not found');
        return;
    }
    
    console.log('Loading categories...');
    
    const categoryButtons = categories.map(category => `
        <div class="col-6 col-md-4 col-lg-2 mb-4">
            <a href="${category.link}" class="category-btn">
                <div class="category-icon mb-3">
                    <i class="${category.icon}"></i>
                </div>
                <h5 data-i18n="${category.name}">${category.name}</h5>
            </a>
        </div>
    `).join('');
    
    categoriesContainer.innerHTML = categoryButtons;
    
    // Apply translations after loading categories
    if (typeof applyLanguage === 'function') {
        applyLanguage();
    }
    
    console.log('Categories loaded successfully');
}

function loadLatestEvents() {
    const latestEventsContainer = document.getElementById('latestEvents');
    if (!latestEventsContainer) {
        console.log('Latest events container not found');
        return;
    }
    
    console.log('Loading latest events...');
    const latestEvents = allEvents.slice(0, 6);
    console.log('Latest events to display:', latestEvents.length);
    
    if (!latestEventsContainer) {
        console.error('Latest events container not found!');
        return;
    }
    
    latestEventsContainer.innerHTML = latestEvents.map(event => createEventCard(event)).join('');
    console.log('Latest events loaded successfully');
}

// Events page initialization
function initializeEventsPage() {
    console.log('Initializing events page...');
    loadAllEvents();
    initializeFilters();
    handleURLParameters();
}

function loadAllEvents() {
    const eventsContainer = document.getElementById('eventsContainer');
    if (!eventsContainer) {
        console.log('Events container not found');
        return;
    }
    console.log('Loading all events...');
    renderEvents(allEvents);
}

function renderEvents(events) {
    const eventsContainer = document.getElementById('eventsContainer');
    const noEventsMessage = document.getElementById('noEvents');
    
    if (!eventsContainer) {
        console.log('Events container not found for rendering');
        return;
    }
    
    if (events.length === 0) {
        eventsContainer.innerHTML = '';
        if (noEventsMessage) noEventsMessage.style.display = 'block';
    } else {
        eventsContainer.innerHTML = events.map(event => createEventCard(event)).join('');
        if (noEventsMessage) noEventsMessage.style.display = 'none';
    }
    
    console.log(`Rendered ${events.length} events`);
}

function initializeFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    const clearFilters = document.getElementById('clearFilters');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterEvents);
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterEvents);
    }
    if (dateFilter) {
        dateFilter.addEventListener('change', filterEvents);
    }
    if (clearFilters) {
        clearFilters.addEventListener('click', clearAllFilters);
    }
}

function filterEvents() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const selectedCategory = document.getElementById('categoryFilter')?.value || '';
    const selectedDate = document.getElementById('dateFilter')?.value || '';
    
    let filteredEvents = allEvents.filter(event => {
        const localizedEvent = getLocalizedEvent(event);
        const matchesSearch = localizedEvent.title.toLowerCase().includes(searchTerm) ||
                             localizedEvent.shortDescription.toLowerCase().includes(searchTerm) ||
                             localizedEvent.location.toLowerCase().includes(searchTerm);
        const matchesCategory = !selectedCategory || event.category === selectedCategory;
        const matchesDate = !selectedDate || event.date === selectedDate;
        
        return matchesSearch && matchesCategory && matchesDate;
    });
    
    renderEvents(filteredEvents);
}

function clearAllFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    
    if (searchInput) searchInput.value = '';
    if (categoryFilter) categoryFilter.value = '';
    if (dateFilter) dateFilter.value = '';
    
    renderEvents(allEvents);
}

function handleURLParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.value = category;
            filterEvents();
        }
    }
}

// Event details page
function initializeEventDetailsPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = parseInt(urlParams.get('id'));
    
    if (eventId) {
        currentEvent = allEvents.find(event => event.id === eventId);
        if (currentEvent) {
            renderEventDetails(currentEvent);
            loadRelatedEvents(currentEvent);
        }
    }
    
    initializeEventActions();
}

function renderEventDetails(event) {
    const localizedEvent = getLocalizedEvent(event);
    const isRTL = document.documentElement.dir === 'rtl';
    const marginClass = isRTL ? 'ms' : 'me';
    
    // Event header
    const eventHeader = document.getElementById('eventHeader');
    if (eventHeader) {
        eventHeader.innerHTML = `
            <h1 class="display-5 fw-bold mb-3">${localizedEvent.title}</h1>
            <div class="d-flex flex-wrap gap-3 mb-4">
                <span class="badge bg-primary fs-6">${getTranslatedCategory(event.category)}</span>
                <span class="text-muted">
                    <i class="fas fa-calendar ${marginClass}-1"></i>${formatDate(event.date)}
                </span>
                <span class="text-muted">
                    <i class="fas fa-clock ${marginClass}-1"></i>${event.time}
                </span>
                <span class="text-muted">
                    <i class="fas fa-map-marker-alt ${marginClass}-1"></i>${localizedEvent.location}
                </span>
            </div>
            <img src="${event.image}" class="img-fluid rounded shadow mb-4" alt="${localizedEvent.title}">
        `;
    }
    
    // Event info card
    const eventInfo = document.getElementById('eventInfo');
    if (eventInfo) {
        eventInfo.innerHTML = `
            <div class="info-item mb-3">
                <strong data-i18n="event.date">Date:</strong><br>
                <span class="text-muted">${formatDate(event.date)} at ${event.time}</span>
            </div>
            <div class="info-item mb-3">
                <strong data-i18n="event.location">Location:</strong><br>
                <span class="text-muted">${localizedEvent.location}</span>
            </div>
            <div class="info-item mb-3">
                <strong data-i18n="event.price">Price:</strong><br>
                <span class="text-muted">${event.price}</span>
            </div>
            <div class="info-item mb-3">
                <strong data-i18n="event.organizer">Organizer:</strong><br>
                <span class="text-muted">${localizedEvent.organizer}</span>
            </div>
            <div class="info-item">
                <strong data-i18n="event.website">Website:</strong><br>
                <a href="https://${localizedEvent.website}" target="_blank" class="text-primary">${localizedEvent.website}</a>
            </div>
        `;
    }
    
    // Event description
    const eventDescription = document.getElementById('eventDescription');
    if (eventDescription) {
        eventDescription.innerHTML = `<p class="lead">${localizedEvent.fullDescription}</p>`;
    }
    
    // Event gallery
    const eventGallery = document.getElementById('eventGallery');
    if (eventGallery && event.gallery) {
        eventGallery.innerHTML = event.gallery.map((image, index) => `
            <div class="col-md-4 mb-3">
                <img src="${image}" class="img-fluid rounded shadow" alt="Event Image ${index + 1}">
            </div>
        `).join('');
    }
}

function loadRelatedEvents(currentEvent) {
    const relatedEventsContainer = document.getElementById('relatedEvents');
    if (relatedEventsContainer) {
        const relatedEvents = allEvents
            .filter(event => event.id !== currentEvent.id && event.category === currentEvent.category)
            .slice(0, 3);
        
        relatedEventsContainer.innerHTML = relatedEvents.map(event => createEventCard(event)).join('');
    }
}

function initializeEventActions() {
    const addToCalendarBtn = document.getElementById('addToCalendar');
    const shareEventBtn = document.getElementById('shareEvent');
    
    if (addToCalendarBtn) {
        addToCalendarBtn.addEventListener('click', addToCalendar);
    }
    if (shareEventBtn) {
        shareEventBtn.addEventListener('click', showShareModal);
    }
}

function addToCalendar() {
    if (currentEvent) {
        const localizedEvent = getLocalizedEvent(currentEvent);
        const startDate = new Date(`${currentEvent.date}T${convertTo24Hour(currentEvent.time)}`);
        const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // Add 2 hours
        
        const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(localizedEvent.title)}&dates=${formatDateForCalendar(startDate)}/${formatDateForCalendar(endDate)}&details=${encodeURIComponent(localizedEvent.fullDescription)}&location=${encodeURIComponent(localizedEvent.location)}`;
        
        window.open(calendarUrl, '_blank');
    }
}

function convertTo24Hour(time12h) {
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') {
        hours = '00';
    }
    if (modifier === 'PM') {
        hours = parseInt(hours, 10) + 12;
    }
    return `${hours.toString().padStart(2, '0')}:${minutes}:00`;
}

function formatDateForCalendar(date) {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

function showShareModal() {
    const shareModal = new bootstrap.Modal(document.getElementById('shareModal'));
    shareModal.show();
}

// Share functions
function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    const localizedEvent = getLocalizedEvent(currentEvent);
    const text = encodeURIComponent(localizedEvent ? localizedEvent.title : 'Check out this event!');
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank');
}

function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const localizedEvent = getLocalizedEvent(currentEvent);
    const text = encodeURIComponent(localizedEvent ? localizedEvent.title : 'Check out this event!');
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
}

function shareOnWhatsApp() {
    const url = encodeURIComponent(window.location.href);
    const localizedEvent = getLocalizedEvent(currentEvent);
    const text = encodeURIComponent(localizedEvent ? `Check out this event: ${localizedEvent.title}` : 'Check out this event!');
    window.open(`https://wa.me/?text=${text} ${url}`, '_blank');
}

// Contact page functionality
function initializeContactPage() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    // Clear previous alerts
    const alertContainer = document.getElementById('alertContainer');
    alertContainer.innerHTML = '';
    
    // Get form data
    const formData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value.trim()
    };
    
    // Validate form
    const validation = validateContactForm(formData);
    
    if (validation.isValid) {
        // Simulate form submission
        showAlert('success', translations[currentLanguage]['success.contact']);
        document.getElementById('contactForm').reset();
        removeValidationClasses();
    } else {
        showAlert('danger', translations[currentLanguage]['validation.general']);
        showValidationErrors(validation.errors);
    }
}

function validateContactForm(data) {
    const errors = {};
    let isValid = true;
    
    // Validate first name
    if (!data.firstName) {
        errors.firstName = translations[currentLanguage]['validation.required'];
        isValid = false;
    }
    
    // Validate last name
    if (!data.lastName) {
        errors.lastName = translations[currentLanguage]['validation.required'];
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email) {
        errors.email = translations[currentLanguage]['validation.required'];
        isValid = false;
    } else if (!emailRegex.test(data.email)) {
        errors.email = translations[currentLanguage]['validation.email'];
        isValid = false;
    }
    
    // Validate subject
    if (!data.subject) {
        errors.subject = translations[currentLanguage]['validation.required'];
        isValid = false;
    }
    
    // Validate message
    if (!data.message) {
        errors.message = translations[currentLanguage]['validation.required'];
        isValid = false;
    } else if (data.message.length < 10) {
        errors.message = translations[currentLanguage]['validation.messageLength'];
        isValid = false;
    }
    
    return { isValid, errors };
}

function showValidationErrors(errors) {
    Object.keys(errors).forEach(field => {
        const input = document.getElementById(field);
        const feedback = input.nextElementSibling;
        
        input.classList.add('is-invalid');
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = errors[field];
        }
    });
}

function removeValidationClasses() {
    const inputs = ['firstName', 'lastName', 'email', 'subject', 'message'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.classList.remove('is-invalid', 'is-valid');
        }
    });
}

function showAlert(type, message) {
    const alertContainer = document.getElementById('alertContainer');
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    alertContainer.innerHTML = alertHtml;
    
    // Auto dismiss success alerts after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            const alert = alertContainer.querySelector('.alert');
            if (alert) {
                const bsAlert = new bootstrap.Alert(alert);
                bsAlert.close();
            }
        }, 5000);
    }
}

// Navigation function
function goToEventDetails(eventId) {
    window.location.href = `event.html?id=${eventId}`;
}

function initializeLanguage() {
    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) {
        languageToggle.addEventListener('click', toggleLanguage);
    }
}
// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Starting initialization...');
    
    initializeDarkMode();
        initializeLanguage(); // Add this line
    initializePage();
    
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add fade-in animation to cards
    const cards = document.querySelectorAll('.card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        cardObserver.observe(card);
    });
});