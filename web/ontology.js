/* Semantic Bubble Lab: foundation ontology v2.0-alpha. Educational models, not universal lexical laws. */
(function(root){
'use strict';
const bubbles={
  "be": {
    "id": "be",
    "label": "Бытие",
    "type": "состояние",
    "family": "Бытие и обладание",
    "core": "Фиксировать свойство, роль, существование или положение субъекта.",
    "model": "BE(S,X)",
    "metaphor": "Снимок реальности: точка уже находится в заданном состоянии.",
    "limits": "Вспомогательный BE в continuous/passive — грамматическая функция; не описывает сам переход.",
    "status": "dialogue-reviewed",
    "counter": {
      "hypothesis": "BE означает становление.",
      "example": "He is ready.",
      "explanation": "Готовность уже есть, переход не указан."
    },
    "practice": {
      "prompt": "Почему be out и get out не одно и то же?",
      "answer": "BE описывает положение, GET — достижение положения."
    },
    "edges": [
      {
        "to": "get",
        "type": "contrast",
        "why": "GET ведёт к новому BE"
      },
      {
        "to": "become",
        "type": "contrast",
        "why": "BECOME описывает становление"
      },
      {
        "to": "stay",
        "type": "preservation",
        "why": "STAY сохраняет BE"
      },
      {
        "to": "have",
        "type": "contrast",
        "why": "HAVE задаёт отношение обладания, а не идентичность"
      }
    ],
    "examples": [
      {
        "en": "Be calm",
        "ru": "Быть спокойным",
        "pattern": "BE + adjective",
        "mechanism": "BE состояние",
        "transparency": "transparent"
      },
      {
        "en": "Be a doctor",
        "ru": "Быть врачом",
        "pattern": "BE + role",
        "mechanism": "BE роль",
        "transparency": "transparent"
      },
      {
        "en": "Be out",
        "ru": "Быть снаружи",
        "pattern": "BE + location",
        "mechanism": "BE OUT",
        "transparency": "transparent"
      }
    ]
  },
  "have": {
    "id": "have",
    "label": "Обладание",
    "type": "отношение",
    "family": "Бытие и обладание",
    "core": "Объект, ресурс, свойство или опыт присутствуют в сфере субъекта.",
    "model": "HAVE(S,X)",
    "metaphor": "Связь субъекта с тем, что у него есть; не обязательно собственность.",
    "limits": "Have to, perfect HAVE и have something done требуют отдельных конструкций.",
    "status": "dialogue-reviewed",
    "counter": {
      "hypothesis": "HAVE означает юридическую собственность.",
      "example": "I have a headache.",
      "explanation": "Головная боль — переживаемое состояние, не собственность."
    },
    "practice": {
      "prompt": "Как GET и KEEP относятся к HAVE?",
      "answer": "GET может создавать HAVE, KEEP может сохранять HAVE."
    },
    "edges": [
      {
        "to": "get",
        "type": "contrast",
        "why": "GET может устанавливать HAVE"
      },
      {
        "to": "keep",
        "type": "preservation",
        "why": "KEEP может сохранять HAVE"
      },
      {
        "to": "lose",
        "type": "opposite",
        "why": "LOSE прекращает обладание"
      },
      {
        "to": "give",
        "type": "contrast",
        "why": "GIVE может менять держателя объекта"
      }
    ],
    "examples": [
      {
        "en": "Have a car",
        "ru": "Иметь машину",
        "pattern": "HAVE + object",
        "mechanism": "HAVE объект",
        "transparency": "transparent"
      },
      {
        "en": "Have time",
        "ru": "Иметь время",
        "pattern": "HAVE + resource",
        "mechanism": "HAVE ресурс",
        "transparency": "transparent"
      },
      {
        "en": "Have a conversation",
        "ru": "Поговорить",
        "pattern": "HAVE + event",
        "mechanism": "HAVE опыт или событие",
        "transparency": "partial"
      }
    ]
  },
  "get": {
    "id": "get",
    "label": "Обретение",
    "type": "изменение",
    "family": "Изменение",
    "core": "Достичь нового положения вещей; механизм перехода не задан.",
    "model": "A → HAVE(S,X) / BE(S,X)",
    "metaphor": "Появилась связь, состояние, возможность или достигнуто место.",
    "limits": "Get + adjective часто совпадает с become. Have got — обладание; get X to do и get X done — отдельные причинные шаблоны. GET a bus — не обязательно обладание.",
    "status": "dialogue-reviewed",
    "counter": {
      "hypothesis": "GET всегда обозначает внешнее или временное изменение.",
      "example": "I got angry. / He got old.",
      "explanation": "Внутреннее состояние и долгосрочное изменение тоже допустимы."
    },
    "practice": {
      "prompt": "Почему get a car, get rich и get home относятся к одной модели?",
      "answer": "В первом случае возникает HAVE, в двух других — новое BE. Причина и длительность не заданы."
    },
    "edges": [
      {
        "to": "have",
        "type": "result",
        "why": "GET a car → HAVE a car"
      },
      {
        "to": "be",
        "type": "result",
        "why": "GET ready → BE ready"
      },
      {
        "to": "become",
        "type": "overlap",
        "why": "GET rich и BECOME rich часто обозначают одно изменение"
      },
      {
        "to": "take",
        "type": "means",
        "why": "TAKE может быть способом GET"
      },
      {
        "to": "make",
        "type": "contrast",
        "why": "MAKE причиняет, GET фокусируется на обретении"
      },
      {
        "to": "lose",
        "type": "opposite",
        "why": "GET money и LOSE money противоположны в обладании"
      }
    ],
    "examples": [
      {
        "en": "Get a car",
        "ru": "Получить машину",
        "pattern": "GET + noun",
        "mechanism": "GET → HAVE a car",
        "transparency": "transparent"
      },
      {
        "en": "Get rich",
        "ru": "Разбогатеть",
        "pattern": "GET + adjective",
        "mechanism": "GET → BE rich",
        "transparency": "transparent"
      },
      {
        "en": "Get home",
        "ru": "Добраться домой",
        "pattern": "GET + place",
        "mechanism": "GET → BE home",
        "transparency": "transparent"
      },
      {
        "en": "Get it",
        "ru": "Понять",
        "pattern": "GET + pronoun",
        "mechanism": "GET → понимание (контекст)",
        "transparency": "partial"
      },
      {
        "en": "Get out",
        "ru": "Выйти",
        "pattern": "GET + particle",
        "mechanism": "GET → BE OUT",
        "transparency": "transparent"
      },
      {
        "en": "Get in",
        "ru": "Попасть внутрь",
        "pattern": "GET + particle",
        "mechanism": "GET → BE IN",
        "transparency": "transparent"
      },
      {
        "en": "Get him to apologize",
        "ru": "Добиться извинения",
        "pattern": "GET + X + to-infinitive",
        "mechanism": "GET → действие X",
        "transparency": "partial"
      },
      {
        "en": "Get my car repaired",
        "ru": "Организовать ремонт машины",
        "pattern": "GET + X + past participle",
        "mechanism": "GET → выполненное действие над X",
        "transparency": "partial"
      }
    ]
  },
  "become": {
    "id": "become",
    "label": "Становление",
    "type": "изменение",
    "family": "Изменение",
    "core": "Начать быть кем-то или каким-то; субъект приобретает новое описание.",
    "model": "A → BE(S,X)",
    "metaphor": "Снимок субъекта меняет подпись, свойство или роль.",
    "limits": "BECOME не кодирует длительность, причину или субъективность. Get + adjective часто совпадает. Become down обычно неестественно; become depressed — нормально.",
    "status": "dialogue-reviewed",
    "counter": {
      "hypothesis": "BECOME всегда длительное или внутреннее изменение.",
      "example": "He became angry when I asked him.",
      "explanation": "Краткая реакция тоже допустима."
    },
    "practice": {
      "prompt": "Почему become a doctor, но get a job?",
      "answer": "BECOME ведёт к BE (роль); GET a job — обретение работы, а не превращение в работу."
    },
    "edges": [
      {
        "to": "be",
        "type": "result",
        "why": "BECOME a doctor → BE a doctor"
      },
      {
        "to": "get",
        "type": "overlap",
        "why": "GET rich ≈ BECOME rich"
      },
      {
        "to": "grow",
        "type": "contrast",
        "why": "GROW часто подчёркивает развитие"
      },
      {
        "to": "change",
        "type": "contrast",
        "why": "CHANGE обозначает отличие без обязательного описания новой роли"
      }
    ],
    "examples": [
      {
        "en": "Become rich",
        "ru": "Стать богатым",
        "pattern": "BECOME + adjective",
        "mechanism": "BECOME → BE rich",
        "transparency": "transparent"
      },
      {
        "en": "Become a doctor",
        "ru": "Стать врачом",
        "pattern": "BECOME + role",
        "mechanism": "BECOME → BE a doctor",
        "transparency": "transparent"
      },
      {
        "en": "Become angry",
        "ru": "Рассержиться",
        "pattern": "BECOME + adjective",
        "mechanism": "BECOME → BE angry",
        "transparency": "transparent"
      },
      {
        "en": "Become independent",
        "ru": "Стать независимым",
        "pattern": "BECOME + adjective",
        "mechanism": "BECOME → BE independent",
        "transparency": "transparent"
      }
    ]
  },
  "change": {
    "id": "change",
    "label": "Изменение",
    "type": "изменение",
    "family": "Изменение",
    "core": "Сделать или стать отличным от прежнего.",
    "model": "X(A) → X(B), A ≠ B",
    "metaphor": "Сравнение двух снимков: хотя бы один параметр другой.",
    "limits": "Может быть переходным и непереходным; change trains — пересадка, change money — обмен.",
    "status": "draft",
    "counter": {
      "hypothesis": "CHANGE всегда означает улучшение.",
      "example": "The weather changed for the worse.",
      "explanation": "Направление оценки не задано."
    },
    "practice": {
      "prompt": "Чем change и become различаются?",
      "answer": "CHANGE фиксирует различие, BECOME — приобретённое описание субъекта."
    },
    "edges": [
      {
        "to": "become",
        "type": "overlap",
        "why": "Становление — разновидность изменения"
      },
      {
        "to": "grow",
        "type": "contrast",
        "why": "Рост добавляет направление развития"
      },
      {
        "to": "turn",
        "type": "overlap",
        "why": "TURN может задавать смену направления или состояния"
      }
    ],
    "examples": [
      {
        "en": "Change the plan",
        "ru": "Изменить план",
        "pattern": "CHANGE + object",
        "mechanism": "CAUSE X(A) → X(B)",
        "transparency": "transparent"
      },
      {
        "en": "Things change",
        "ru": "Всё меняется",
        "pattern": "CHANGE",
        "mechanism": "A ≠ B",
        "transparency": "transparent"
      },
      {
        "en": "Change trains",
        "ru": "Пересесть на другой поезд",
        "pattern": "CHANGE + plural noun",
        "mechanism": "Замена одного поезда другим",
        "transparency": "partial"
      }
    ]
  },
  "grow": {
    "id": "grow",
    "label": "Рост",
    "type": "изменение",
    "family": "Изменение",
    "core": "Развиваться или увеличиваться; иногда вызывать рост.",
    "model": "X(t1) → более развитый X(t2)",
    "metaphor": "Растение, которое набирает размер или свойства во времени.",
    "limits": "Grow angry/old не обязательно буквально растёт размер; grow vegetables — выращивать; рост не обязательно полезен.",
    "status": "draft",
    "counter": {
      "hypothesis": "GROW всегда означает увеличение размера.",
      "example": "She grew tired.",
      "explanation": "Изменяется степень состояния, а не размер."
    },
    "practice": {
      "prompt": "Чем grow stronger отличается от get stronger?",
      "answer": "GROW склонен профилировать развитие, GET — обретение нового уровня; оба могут быть постепенными."
    },
    "edges": [
      {
        "to": "become",
        "type": "overlap",
        "why": "GROW tired ведёт к BE tired"
      },
      {
        "to": "change",
        "type": "contrast",
        "why": "GROW часто задаёт направление изменения"
      },
      {
        "to": "get",
        "type": "overlap",
        "why": "GET stronger и GROW stronger пересекаются"
      }
    ],
    "examples": [
      {
        "en": "Grow stronger",
        "ru": "Стать сильнее",
        "pattern": "GROW + comparative",
        "mechanism": "Развитие силы",
        "transparency": "metaphorical"
      },
      {
        "en": "Grow tomatoes",
        "ru": "Выращивать помидоры",
        "pattern": "GROW + object",
        "mechanism": "CAUSE рост растений",
        "transparency": "transparent"
      },
      {
        "en": "Grow up",
        "ru": "Вырасти",
        "pattern": "GROW + particle",
        "mechanism": "Развитие до взрослого состояния",
        "transparency": "partial"
      }
    ]
  },
  "keep": {
    "id": "keep",
    "label": "Сохранение",
    "type": "сохранение",
    "family": "Сохранение",
    "core": "Не дать обладанию, состоянию или процессу прекратиться либо измениться.",
    "model": "HAVE / BE / DO → сохраняется",
    "metaphor": "Удерживать выбранный параметр в заданном диапазоне.",
    "limits": "STAY относится к самому субъекту; KEEP может управлять другим объектом. Keep out без объекта — не входить; keep X out — не впускать. Keep a promise — выполнять обязательство.",
    "status": "dialogue-reviewed",
    "counter": {
      "hypothesis": "KEEP всегда означает держать предмет рукой.",
      "example": "Keep calm.",
      "explanation": "Сохраняется состояние, не физический предмет."
    },
    "practice": {
      "prompt": "Сравни keep him out и stay out.",
      "answer": "KEEP поддерживает положение другого субъекта, STAY — собственное пребывание снаружи."
    },
    "edges": [
      {
        "to": "have",
        "type": "preservation",
        "why": "KEEP the money сохраняет HAVE"
      },
      {
        "to": "be",
        "type": "preservation",
        "why": "KEEP calm сохраняет BE"
      },
      {
        "to": "stay",
        "type": "contrast",
        "why": "STAY сохраняет собственное BE"
      },
      {
        "to": "hold",
        "type": "overlap",
        "why": "HOLD часто подчёркивает удержание позиции"
      },
      {
        "to": "out",
        "type": "composition",
        "why": "KEEP OUT поддерживает внешнее положение"
      },
      {
        "to": "in",
        "type": "composition",
        "why": "KEEP IN поддерживает внутреннее положение"
      },
      {
        "to": "lose",
        "type": "opposite",
        "why": "KEEP может предотвращать LOSE"
      }
    ],
    "examples": [
      {
        "en": "Keep the money",
        "ru": "Оставить деньги у себя",
        "pattern": "KEEP + noun",
        "mechanism": "KEEP → HAVE money сохраняется",
        "transparency": "transparent"
      },
      {
        "en": "Keep calm",
        "ru": "Сохранять спокойствие",
        "pattern": "KEEP + adjective",
        "mechanism": "KEEP → BE calm сохраняется",
        "transparency": "transparent"
      },
      {
        "en": "Keep going",
        "ru": "Продолжать",
        "pattern": "KEEP + -ing",
        "mechanism": "KEEP → DO продолжается",
        "transparency": "transparent"
      },
      {
        "en": "Keep him out",
        "ru": "Не впускать его",
        "pattern": "KEEP + X + particle",
        "mechanism": "KEEP → BE OUT(X) сохраняется",
        "transparency": "transparent"
      },
      {
        "en": "Keep out",
        "ru": "Не входить",
        "pattern": "KEEP + particle",
        "mechanism": "KEEP → BE OUT сохраняется",
        "transparency": "transparent"
      },
      {
        "en": "Keep the cat in",
        "ru": "Не выпускать кота",
        "pattern": "KEEP + X + particle",
        "mechanism": "KEEP → BE IN(X) сохраняется",
        "transparency": "transparent"
      },
      {
        "en": "Keep a promise",
        "ru": "Сдержать обещание",
        "pattern": "KEEP + noun",
        "mechanism": "Выполнить обязательство",
        "transparency": "partial"
      }
    ]
  },
  "hold": {
    "id": "hold",
    "label": "Удержание",
    "type": "сохранение",
    "family": "Сохранение",
    "core": "Удерживать объект, позицию или отношение под контролем.",
    "model": "HOLD(S,X) → X не высвобожден / не смещён",
    "metaphor": "Рука или опора препятствует уходу объекта.",
    "limits": "Hold a meeting — проводить; hold an opinion — придерживаться; hold two litres — вместимость. Не все значения требуют активного усилия.",
    "status": "draft",
    "counter": {
      "hypothesis": "HOLD всегда физический захват.",
      "example": "Hold your position.",
      "explanation": "Можно удерживать абстрактную позицию."
    },
    "practice": {
      "prompt": "Чем hold the door open и keep the door open различаются?",
      "answer": "Оба сохраняют открытость; HOLD чаще фокусируется на удерживающем действии, KEEP — на сохранении результата."
    },
    "edges": [
      {
        "to": "keep",
        "type": "overlap",
        "why": "Оба могут сохранять положение"
      },
      {
        "to": "take",
        "type": "contrast",
        "why": "TAKE приобретает контроль, HOLD удерживает"
      },
      {
        "to": "let",
        "type": "contrast",
        "why": "LET go допускает освобождение удерживаемого"
      }
    ],
    "examples": [
      {
        "en": "Hold my hand",
        "ru": "Держи меня за руку",
        "pattern": "HOLD + object",
        "mechanism": "Физическое удержание",
        "transparency": "transparent"
      },
      {
        "en": "Hold your position",
        "ru": "Удерживай позицию",
        "pattern": "HOLD + object",
        "mechanism": "Не отступать с позиции",
        "transparency": "metaphorical"
      },
      {
        "en": "Hold a meeting",
        "ru": "Провести собрание",
        "pattern": "HOLD + event",
        "mechanism": "Организовать событие",
        "transparency": "partial"
      }
    ]
  },
  "stay": {
    "id": "stay",
    "label": "Пребывание",
    "type": "сохранение",
    "family": "Сохранение",
    "core": "Оставаться в том же месте или состоянии.",
    "model": "BE(S,X) → BE(S,X)",
    "metaphor": "Точка не покидает область, даже если время проходит.",
    "limits": "STAY не управляет отдельным объектом; stay the proceedings — редкое отдельное значение.",
    "status": "dialogue-reviewed",
    "counter": {
      "hypothesis": "STAY требует неподвижности тела.",
      "example": "Stay in touch.",
      "explanation": "Сохраняется связь, а не физическая неподвижность."
    },
    "practice": {
      "prompt": "Почему the door stays open и keep the door open различны?",
      "answer": "В первом дверь остаётся открытой, во втором кто-то сохраняет это состояние."
    },
    "edges": [
      {
        "to": "be",
        "type": "preservation",
        "why": "STAY сохраняет BE"
      },
      {
        "to": "keep",
        "type": "contrast",
        "why": "KEEP может сохранять BE другого"
      },
      {
        "to": "leave",
        "type": "opposite",
        "why": "LEAVE может прекращать пребывание"
      },
      {
        "to": "out",
        "type": "composition",
        "why": "STAY OUT сохраняет внешнее положение"
      },
      {
        "to": "in",
        "type": "composition",
        "why": "STAY IN сохраняет внутреннее положение"
      }
    ],
    "examples": [
      {
        "en": "Stay calm",
        "ru": "Оставаться спокойным",
        "pattern": "STAY + adjective",
        "mechanism": "STAY → BE calm сохраняется",
        "transparency": "transparent"
      },
      {
        "en": "Stay out",
        "ru": "Оставаться снаружи",
        "pattern": "STAY + particle",
        "mechanism": "STAY → BE OUT сохраняется",
        "transparency": "transparent"
      },
      {
        "en": "Stay in",
        "ru": "Остаться дома или внутри",
        "pattern": "STAY + particle",
        "mechanism": "STAY → BE IN сохраняется",
        "transparency": "transparent"
      },
      {
        "en": "Stay in touch",
        "ru": "Оставаться на связи",
        "pattern": "STAY + phrase",
        "mechanism": "Сохранить контакт",
        "transparency": "metaphorical"
      }
    ]
  },
  "lose": {
    "id": "lose",
    "label": "Утрата",
    "type": "утрата",
    "family": "Утрата и разделение",
    "core": "Перестать обладать ресурсом, контролем, положением или преимуществом.",
    "model": "HAVE(S,X) → ¬HAVE(S,X)",
    "metaphor": "Связь с тем, что было доступно, разрывается.",
    "limits": "Lose a game — проиграть; lose someone — потерять связь, человека или след; не обязательно добровольно.",
    "status": "draft",
    "counter": {
      "hypothesis": "LOSE всегда означает не найти предмет.",
      "example": "Lose weight.",
      "explanation": "Уменьшение количества, а не пропажа предмета."
    },
    "practice": {
      "prompt": "Как lose control соотносится с HAVE и KEEP?",
      "answer": "LOSE прекращает контроль; KEEP сохраняет его."
    },
    "edges": [
      {
        "to": "have",
        "type": "opposite",
        "why": "Прекращение HAVE в ряде употреблений"
      },
      {
        "to": "get",
        "type": "opposite",
        "why": "GET и LOSE противоположны в обладании"
      },
      {
        "to": "keep",
        "type": "opposite",
        "why": "KEEP предотвращает потерю"
      },
      {
        "to": "break",
        "type": "overlap",
        "why": "BREAK может разрывать связь"
      }
    ],
    "examples": [
      {
        "en": "Lose money",
        "ru": "Потерять деньги",
        "pattern": "LOSE + resource",
        "mechanism": "HAVE money → меньше/нет money",
        "transparency": "transparent"
      },
      {
        "en": "Lose control",
        "ru": "Потерять контроль",
        "pattern": "LOSE + abstract noun",
        "mechanism": "Утрата контроля",
        "transparency": "metaphorical"
      },
      {
        "en": "Lose a game",
        "ru": "Проиграть игру",
        "pattern": "LOSE + event",
        "mechanism": "Не победить",
        "transparency": "partial"
      }
    ]
  },
  "break": {
    "id": "break",
    "label": "Нарушение целостности",
    "type": "утрата",
    "family": "Утрата и разделение",
    "core": "Нарушить целостность, непрерывность или действие установленной связи.",
    "model": "WHOLE / CONTINUOUS → DISRUPTED",
    "metaphor": "Целая линия разрывается или в ней появляется разрыв.",
    "limits": "Break a record — превысить рекорд; take a break — перерыв; break even — выйти в ноль.",
    "status": "draft",
    "counter": {
      "hypothesis": "BREAK обязательно разрушает материальный предмет.",
      "example": "Break a promise.",
      "explanation": "Нарушается обязательство, а не предмет."
    },
    "practice": {
      "prompt": "Чем break и lose отличаются?",
      "answer": "BREAK нарушает целостность, LOSE — связь обладания или контроля."
    },
    "edges": [
      {
        "to": "keep",
        "type": "opposite",
        "why": "KEEP может сохранять целостность или обещание"
      },
      {
        "to": "lose",
        "type": "overlap",
        "why": "Нарушение связи иногда ведёт к утрате"
      },
      {
        "to": "change",
        "type": "overlap",
        "why": "Разрыв является разновидностью изменения"
      }
    ],
    "examples": [
      {
        "en": "Break the glass",
        "ru": "Разбить стекло",
        "pattern": "BREAK + object",
        "mechanism": "CAUSE потерю целостности",
        "transparency": "transparent"
      },
      {
        "en": "Break a promise",
        "ru": "Нарушить обещание",
        "pattern": "BREAK + obligation",
        "mechanism": "Разрыв обязательства",
        "transparency": "metaphorical"
      },
      {
        "en": "Break a record",
        "ru": "Побить рекорд",
        "pattern": "BREAK + record",
        "mechanism": "Превысить прежний предел",
        "transparency": "partial"
      }
    ]
  },
  "leave": {
    "id": "leave",
    "label": "Оставление",
    "type": "утрата",
    "family": "Утрата и разделение",
    "core": "Отделиться от места, человека, состояния или оставить что-то в определённом положении.",
    "model": "S separates from X / X remains",
    "metaphor": "Две точки расходятся; одна может остаться на месте.",
    "limits": "Leave X open — оставить в состоянии; leave a message — оставить сообщение; не всегда намеренная потеря.",
    "status": "draft",
    "counter": {
      "hypothesis": "LEAVE всегда означает уйти самому.",
      "example": "Leave the door open.",
      "explanation": "Открытое положение двери сохраняется."
    },
    "practice": {
      "prompt": "Сравни leave the key и lose the key.",
      "answer": "LEAVE может намеренно оставить ключ; LOSE — утратить доступ или обладание."
    },
    "edges": [
      {
        "to": "stay",
        "type": "opposite",
        "why": "LEAVE прекращает пребывание субъекта"
      },
      {
        "to": "go",
        "type": "overlap",
        "why": "GO — движение, LEAVE — отрыв от исходного"
      },
      {
        "to": "keep",
        "type": "contrast",
        "why": "LEAVE X in state — оставить, KEEP X in state — поддерживать"
      },
      {
        "to": "lose",
        "type": "contrast",
        "why": "LOSE не обязательно подразумевает оставление"
      }
    ],
    "examples": [
      {
        "en": "Leave the room",
        "ru": "Покинуть комнату",
        "pattern": "LEAVE + place",
        "mechanism": "S прекращает BE IN",
        "transparency": "transparent"
      },
      {
        "en": "Leave the door open",
        "ru": "Оставить дверь открытой",
        "pattern": "LEAVE + X + adjective",
        "mechanism": "X остаётся BE open",
        "transparency": "transparent"
      },
      {
        "en": "Leave a message",
        "ru": "Оставить сообщение",
        "pattern": "LEAVE + object",
        "mechanism": "Сделать сообщение доступным после ухода",
        "transparency": "partial"
      }
    ]
  },
  "make": {
    "id": "make",
    "label": "Причинение",
    "type": "действие",
    "family": "Причинение и действие",
    "core": "Создать результат или вызвать действие либо состояние.",
    "model": "CAUSE(S, BE/DO/X)",
    "metaphor": "Воздействие приводит к результату: появилась вещь, состояние или действие.",
    "limits": "MAKE и DO часто различаются по устойчивым сочетаниям. Make X do, но get X to do; make up имеет несколько закреплённых значений.",
    "status": "draft",
    "counter": {
      "hypothesis": "MAKE всегда означает изготовление предмета.",
      "example": "Make him happy.",
      "explanation": "Причиняется эмоциональное состояние."
    },
    "practice": {
      "prompt": "Чем make him leave отличается от let him leave?",
      "answer": "MAKE причиняет/заставляет, LET допускает действие."
    },
    "edges": [
      {
        "to": "be",
        "type": "causation",
        "why": "MAKE him happy → BE happy"
      },
      {
        "to": "do",
        "type": "causation",
        "why": "MAKE him leave → действие другого"
      },
      {
        "to": "let",
        "type": "contrast",
        "why": "MAKE причиняет, LET допускает"
      },
      {
        "to": "get",
        "type": "contrast",
        "why": "GET фокусируется на достижении, MAKE на причинении"
      }
    ],
    "examples": [
      {
        "en": "Make a plan",
        "ru": "Составить план",
        "pattern": "MAKE + noun",
        "mechanism": "CAUSE создание плана",
        "transparency": "transparent"
      },
      {
        "en": "Make him happy",
        "ru": "Сделать его счастливым",
        "pattern": "MAKE + X + adjective",
        "mechanism": "MAKE → BE happy(X)",
        "transparency": "transparent"
      },
      {
        "en": "Make him leave",
        "ru": "Заставить его уйти",
        "pattern": "MAKE + X + bare infinitive",
        "mechanism": "MAKE → DO(X)",
        "transparency": "transparent"
      }
    ]
  },
  "do": {
    "id": "do",
    "label": "Выполнение",
    "type": "действие",
    "family": "Причинение и действие",
    "core": "Осуществлять действие или деятельность.",
    "model": "DO(S,A)",
    "metaphor": "Процесс запускается и выполняется, результат не обязательно выделен.",
    "limits": "DO вспомогательный и замещающий глагол — отдельные функции. Make/do collocations надо изучать.",
    "status": "draft",
    "counter": {
      "hypothesis": "DO гарантирует успешный результат.",
      "example": "I did my best, but failed.",
      "explanation": "Усилие было, успех не гарантирован."
    },
    "practice": {
      "prompt": "Как do homework отличается от make a plan?",
      "answer": "DO профилирует выполнение деятельности, MAKE — создание результата; сочетания закреплены."
    },
    "edges": [
      {
        "to": "make",
        "type": "contrast",
        "why": "MAKE чаще выделяет результат"
      },
      {
        "to": "keep",
        "type": "preservation",
        "why": "KEEP doing сохраняет деятельность"
      },
      {
        "to": "go",
        "type": "overlap",
        "why": "GO может описывать движение как действие"
      }
    ],
    "examples": [
      {
        "en": "Do homework",
        "ru": "Делать домашнее задание",
        "pattern": "DO + activity",
        "mechanism": "Выполнение деятельности",
        "transparency": "transparent"
      },
      {
        "en": "Do your best",
        "ru": "Сделай всё возможное",
        "pattern": "DO + noun phrase",
        "mechanism": "Приложить максимум усилий",
        "transparency": "partial"
      },
      {
        "en": "Do the dishes",
        "ru": "Помыть посуду",
        "pattern": "DO + object",
        "mechanism": "Закреплённое название работы",
        "transparency": "partial"
      }
    ]
  },
  "let": {
    "id": "let",
    "label": "Допущение",
    "type": "действие",
    "family": "Причинение и действие",
    "core": "Позволить действию или изменению произойти, не препятствовать.",
    "model": "ALLOW(S, DO/BE(X))",
    "metaphor": "Открыть шлюз: возможность есть, результат не обязательно достигнут.",
    "limits": "Let X do без to; let someone down — подвести; let us — предложение действия. Разрешение не гарантирует действия.",
    "status": "draft",
    "counter": {
      "hypothesis": "LET всегда заставляет другого действовать.",
      "example": "I let him leave, but he stayed.",
      "explanation": "Разрешение не равняется фактическому уходу."
    },
    "practice": {
      "prompt": "Сравни let him out и keep him out.",
      "answer": "LET допускает выход, KEEP поддерживает нахождение снаружи."
    },
    "edges": [
      {
        "to": "make",
        "type": "contrast",
        "why": "MAKE причиняет, LET допускает"
      },
      {
        "to": "do",
        "type": "permission",
        "why": "LET X do допускает действие"
      },
      {
        "to": "out",
        "type": "composition",
        "why": "LET X OUT допускает выход"
      },
      {
        "to": "in",
        "type": "composition",
        "why": "LET X IN допускает вход"
      },
      {
        "to": "keep",
        "type": "contrast",
        "why": "KEEP поддерживает, LET допускает переход"
      }
    ],
    "examples": [
      {
        "en": "Let him go",
        "ru": "Отпустить его",
        "pattern": "LET + X + verb",
        "mechanism": "LET → разрешить GO(X)",
        "transparency": "transparent"
      },
      {
        "en": "Let him out",
        "ru": "Выпустить его",
        "pattern": "LET + X + particle",
        "mechanism": "LET → допустить OUT(X)",
        "transparency": "transparent"
      },
      {
        "en": "Let him in",
        "ru": "Впустить его",
        "pattern": "LET + X + particle",
        "mechanism": "LET → допустить IN(X)",
        "transparency": "transparent"
      },
      {
        "en": "Let it happen",
        "ru": "Позволить этому случиться",
        "pattern": "LET + X + verb",
        "mechanism": "Допустить событие",
        "transparency": "transparent"
      }
    ]
  },
  "put": {
    "id": "put",
    "label": "Помещение",
    "type": "действие",
    "family": "Причинение и действие",
    "core": "Поместить объект в заданное положение или состояние.",
    "model": "CAUSE BE(X,location/state)",
    "metaphor": "Перемещаем элемент в выбранный слот.",
    "limits": "Put up with — терпеть; put off — откладывать или отталкивать; put out a fire — потушить. Не выводить все значения буквально.",
    "status": "draft",
    "counter": {
      "hypothesis": "PUT всегда перемещает физическую вещь.",
      "example": "Put pressure on him.",
      "explanation": "Воздействие описывается пространственной метафорой."
    },
    "practice": {
      "prompt": "Как put it in отличается от get in?",
      "answer": "PUT причиняет положение другого объекта, GET — достижение положения субъектом."
    },
    "edges": [
      {
        "to": "be",
        "type": "causation",
        "why": "PUT X IN → BE IN(X)"
      },
      {
        "to": "get",
        "type": "contrast",
        "why": "GET достигает, PUT помещает"
      },
      {
        "to": "in",
        "type": "composition",
        "why": "PUT X IN задаёт внутреннее положение"
      },
      {
        "to": "out",
        "type": "composition",
        "why": "PUT X OUT задаёт внешнее положение"
      },
      {
        "to": "set",
        "type": "overlap",
        "why": "SET может устанавливать положение или параметры"
      }
    ],
    "examples": [
      {
        "en": "Put it in",
        "ru": "Помести это внутрь",
        "pattern": "PUT + X + particle",
        "mechanism": "PUT → BE IN(X)",
        "transparency": "transparent"
      },
      {
        "en": "Put it out",
        "ru": "Помести это наружу",
        "pattern": "PUT + X + particle",
        "mechanism": "PUT → BE OUT(X), в пространственном контексте",
        "transparency": "transparent"
      },
      {
        "en": "Put pressure on him",
        "ru": "Оказать на него давление",
        "pattern": "PUT + noun + on",
        "mechanism": "Поместить абстрактную нагрузку",
        "transparency": "metaphorical"
      }
    ]
  },
  "set": {
    "id": "set",
    "label": "Установление",
    "type": "действие",
    "family": "Причинение и действие",
    "core": "Задать положение, параметр, правило или условие.",
    "model": "SET(S,X,value)",
    "metaphor": "Регулятор фиксируется на выбранной отметке.",
    "limits": "Set имеет много самостоятельных значений: set in, sun sets, set a record; не всегда физическое положение.",
    "status": "draft",
    "counter": {
      "hypothesis": "SET всегда требует перемещения предмета.",
      "example": "Set a deadline.",
      "explanation": "Устанавливается временная граница."
    },
    "practice": {
      "prompt": "Чем set the temperature отличается от keep the temperature stable?",
      "answer": "SET задаёт значение, KEEP поддерживает его."
    },
    "edges": [
      {
        "to": "put",
        "type": "overlap",
        "why": "PUT размещает объект, SET задаёт положение или параметр"
      },
      {
        "to": "keep",
        "type": "contrast",
        "why": "SET устанавливает, KEEP сохраняет"
      },
      {
        "to": "make",
        "type": "overlap",
        "why": "SET может создавать условие"
      }
    ],
    "examples": [
      {
        "en": "Set the temperature",
        "ru": "Задать температуру",
        "pattern": "SET + parameter",
        "mechanism": "Установить значение",
        "transparency": "transparent"
      },
      {
        "en": "Set a deadline",
        "ru": "Установить срок",
        "pattern": "SET + limit",
        "mechanism": "Задать временную границу",
        "transparency": "metaphorical"
      },
      {
        "en": "Set it down",
        "ru": "Поставить это",
        "pattern": "SET + X + particle",
        "mechanism": "Установить положение DOWN",
        "transparency": "transparent"
      }
    ]
  },
  "give": {
    "id": "give",
    "label": "Передача",
    "type": "передача",
    "family": "Передача",
    "core": "Предоставить объект, ресурс, информацию или возможность получателю.",
    "model": "GIVE(S,X,R) → доступ/HAVE(R,X)",
    "metaphor": "Связь с ресурсом возникает у адресата; исходный субъект не всегда теряет ресурс.",
    "limits": "Give advice — не терять собственное знание; give up, give in — закреплённые сочетания.",
    "status": "draft",
    "counter": {
      "hypothesis": "GIVE всегда означает потерять то, что передал.",
      "example": "Give someone advice.",
      "explanation": "Знание не исчезает у дающего."
    },
    "practice": {
      "prompt": "Почему give и take могут описывать одно событие?",
      "answer": "GIVE профилирует источник передачи, TAKE — получение со стороны берущего."
    },
    "edges": [
      {
        "to": "take",
        "type": "perspective",
        "why": "Разные роли в передаче"
      },
      {
        "to": "have",
        "type": "result",
        "why": "Получатель может обрести HAVE"
      },
      {
        "to": "get",
        "type": "contrast",
        "why": "GET не требует явного источника передачи"
      },
      {
        "to": "bring",
        "type": "overlap",
        "why": "BRING может доставлять объект адресату"
      }
    ],
    "examples": [
      {
        "en": "Give me a chance",
        "ru": "Дай мне шанс",
        "pattern": "GIVE + R + X",
        "mechanism": "GIVE → HAVE chance(R)",
        "transparency": "transparent"
      },
      {
        "en": "Give advice",
        "ru": "Дать совет",
        "pattern": "GIVE + information",
        "mechanism": "Предоставить информацию",
        "transparency": "transparent"
      },
      {
        "en": "Give up",
        "ru": "Сдаться, прекратить попытки",
        "pattern": "GIVE + particle",
        "mechanism": "Закреплённое значение отказа",
        "transparency": "idiomatic"
      }
    ]
  },
  "take": {
    "id": "take",
    "label": "Взятие",
    "type": "передача",
    "family": "Передача",
    "core": "Взять объект, принять ресурс или направить что-то с собой.",
    "model": "TAKE(S,X) → control/access(S,X)",
    "metaphor": "Рука забирает или принимает элемент в свою сферу.",
    "limits": "Take a shower, take time, take a risk — разные конструкции, не физическое взятие.",
    "status": "draft",
    "counter": {
      "hypothesis": "TAKE всегда означает присвоить чужую собственность.",
      "example": "Take a seat.",
      "explanation": "Занимается место, не собственность."
    },
    "practice": {
      "prompt": "Чем take a gift и get a gift различаются?",
      "answer": "TAKE выделяет принятие/взятие, GET — факт обретения."
    },
    "edges": [
      {
        "to": "get",
        "type": "means",
        "why": "TAKE может быть способом GET"
      },
      {
        "to": "give",
        "type": "perspective",
        "why": "Источник и получатель передачи"
      },
      {
        "to": "hold",
        "type": "contrast",
        "why": "TAKE приобретает, HOLD удерживает"
      },
      {
        "to": "out",
        "type": "composition",
        "why": "TAKE X OUT извлекает"
      }
    ],
    "examples": [
      {
        "en": "Take the key",
        "ru": "Возьми ключ",
        "pattern": "TAKE + object",
        "mechanism": "Приобрести контроль над ключом",
        "transparency": "transparent"
      },
      {
        "en": "Take it out",
        "ru": "Достань это",
        "pattern": "TAKE + X + particle",
        "mechanism": "TAKE → переместить X OUT",
        "transparency": "transparent"
      },
      {
        "en": "Take a risk",
        "ru": "Пойти на риск",
        "pattern": "TAKE + event noun",
        "mechanism": "Принять на себя риск",
        "transparency": "partial"
      }
    ]
  },
  "bring": {
    "id": "bring",
    "label": "Доставка к ориентиру",
    "type": "передача",
    "family": "Передача",
    "core": "Переместить объект к выбранному ориентиру, часто к говорящему или адресату.",
    "model": "MOVE(X) → reference point",
    "metaphor": "Предмет перемещается вместе с носителем к месту, принятому за «сюда».",
    "limits": "Ориентир зависит от контекста, не всегда говорящий. Bring about — вызвать; bring up — поднять тему или воспитать.",
    "status": "draft",
    "counter": {
      "hypothesis": "BRING всегда означает доставить именно ко мне.",
      "example": "Bring your passport to the interview.",
      "explanation": "Ориентир — место собеседования."
    },
    "practice": {
      "prompt": "Чем bring it here и take it there различаются?",
      "answer": "BRING направляет к принятому ориентиру, TAKE может профилировать унесение от него; контекст определяет ориентацию."
    },
    "edges": [
      {
        "to": "come",
        "type": "overlap",
        "why": "COME движется к ориентиру, BRING перемещает туда объект"
      },
      {
        "to": "take",
        "type": "contrast",
        "why": "TAKE может профилировать унесение"
      },
      {
        "to": "give",
        "type": "overlap",
        "why": "Доставка может предшествовать передаче"
      },
      {
        "to": "move",
        "type": "means",
        "why": "Перемещение объекта"
      }
    ],
    "examples": [
      {
        "en": "Bring it here",
        "ru": "Принеси это сюда",
        "pattern": "BRING + X + location",
        "mechanism": "MOVE X к ориентиру",
        "transparency": "transparent"
      },
      {
        "en": "Bring a friend",
        "ru": "Приведи друга",
        "pattern": "BRING + person",
        "mechanism": "Доставить/привести к событию",
        "transparency": "transparent"
      },
      {
        "en": "Bring about change",
        "ru": "Вызвать изменение",
        "pattern": "BRING + about + object",
        "mechanism": "Причинить результат",
        "transparency": "idiomatic"
      }
    ]
  },
  "go": {
    "id": "go",
    "label": "Движение от ориентира / вперёд",
    "type": "движение",
    "family": "Движение",
    "core": "Перемещаться или продолжать путь, не обязательно к говорящему.",
    "model": "MOVE(S, path)",
    "metaphor": "Точка движется по маршруту; исходный ориентир может оставаться позади.",
    "limits": "GO не всегда движение: go bad, go wrong, go well; не считать всякое GO движением от говорящего.",
    "status": "draft",
    "counter": {
      "hypothesis": "GO всегда означает движение от говорящего.",
      "example": "I'll go to your office.",
      "explanation": "Направление задаёт контекст, не строго удаление от говорящего."
    },
    "practice": {
      "prompt": "Чем go out и get out различаются?",
      "answer": "GO профилирует движение, GET — достижение положения OUT."
    },
    "edges": [
      {
        "to": "move",
        "type": "overlap",
        "why": "GO — частый способ описания движения"
      },
      {
        "to": "come",
        "type": "contrast",
        "why": "COME тяготеет к выбранному ориентиру"
      },
      {
        "to": "leave",
        "type": "overlap",
        "why": "GO может сопровождать уход"
      },
      {
        "to": "out",
        "type": "composition",
        "why": "GO OUT движется наружу"
      },
      {
        "to": "in",
        "type": "composition",
        "why": "GO IN движется внутрь"
      }
    ],
    "examples": [
      {
        "en": "Go out",
        "ru": "Выйти",
        "pattern": "GO + particle",
        "mechanism": "GO → движение OUT",
        "transparency": "transparent"
      },
      {
        "en": "Go in",
        "ru": "Войти",
        "pattern": "GO + particle",
        "mechanism": "GO → движение IN",
        "transparency": "transparent"
      },
      {
        "en": "Go bad",
        "ru": "Испортиться",
        "pattern": "GO + adjective",
        "mechanism": "Переход к нежелательному состоянию",
        "transparency": "partial"
      }
    ]
  },
  "come": {
    "id": "come",
    "label": "Приближение к ориентиру",
    "type": "движение",
    "family": "Движение",
    "core": "Двигаться к точке отсчёта, связанной с участниками или ситуацией.",
    "model": "MOVE(S) → reference point",
    "metaphor": "Стрелка направлена к выбранной точке встречи.",
    "limits": "COME может относиться к будущему месту адресата; come true, come up — закреплённые значения.",
    "status": "draft",
    "counter": {
      "hypothesis": "COME всегда означает движение к говорящему.",
      "example": "I'm coming to your house.",
      "explanation": "Ориентир может быть адресатом."
    },
    "practice": {
      "prompt": "Чем come here отличается от bring it here?",
      "answer": "COME перемещает субъект, BRING — объект вместе с субъектом."
    },
    "edges": [
      {
        "to": "go",
        "type": "contrast",
        "why": "Разная ориентация движения"
      },
      {
        "to": "bring",
        "type": "overlap",
        "why": "BRING доставляет объект к ориентиру"
      },
      {
        "to": "reach",
        "type": "contrast",
        "why": "REACH фокусируется на достигнутой точке"
      },
      {
        "to": "move",
        "type": "overlap",
        "why": "COME — ориентированное движение"
      }
    ],
    "examples": [
      {
        "en": "Come here",
        "ru": "Подойди сюда",
        "pattern": "COME + location",
        "mechanism": "MOVE к ориентиру",
        "transparency": "transparent"
      },
      {
        "en": "Come home",
        "ru": "Прийти домой",
        "pattern": "COME + place",
        "mechanism": "MOVE к дому",
        "transparency": "transparent"
      },
      {
        "en": "Come true",
        "ru": "Сбыться",
        "pattern": "COME + adjective",
        "mechanism": "Переход к реальности",
        "transparency": "partial"
      }
    ]
  },
  "move": {
    "id": "move",
    "label": "Перемещение",
    "type": "движение",
    "family": "Движение",
    "core": "Изменять положение или заставлять объект изменить положение.",
    "model": "POSITION(X,A) → POSITION(X,B)",
    "metaphor": "Смена координат; направление и цель могут не быть заданы.",
    "limits": "Move someone — растрогать; move on — перейти к следующему этапу; move house — переехать.",
    "status": "draft",
    "counter": {
      "hypothesis": "MOVE всегда требует физического перемещения.",
      "example": "Her story moved me.",
      "explanation": "Изменение эмоционального состояния метафорическое."
    },
    "practice": {
      "prompt": "Чем move и reach различаются?",
      "answer": "MOVE описывает изменение положения; REACH — достижение ориентира."
    },
    "edges": [
      {
        "to": "go",
        "type": "overlap",
        "why": "GO описывает направленное движение"
      },
      {
        "to": "come",
        "type": "overlap",
        "why": "COME направляет к ориентиру"
      },
      {
        "to": "reach",
        "type": "contrast",
        "why": "REACH выделяет конец пути"
      },
      {
        "to": "change",
        "type": "overlap",
        "why": "Перемещение — изменение положения"
      }
    ],
    "examples": [
      {
        "en": "Move the chair",
        "ru": "Передвинь стул",
        "pattern": "MOVE + object",
        "mechanism": "CAUSE POSITION change",
        "transparency": "transparent"
      },
      {
        "en": "Move forward",
        "ru": "Двигаться вперёд",
        "pattern": "MOVE + direction",
        "mechanism": "Перемещение в заданном направлении",
        "transparency": "transparent"
      },
      {
        "en": "Move on",
        "ru": "Двигаться дальше, оставить прошлое",
        "pattern": "MOVE + particle",
        "mechanism": "Переход к следующему этапу",
        "transparency": "metaphorical"
      }
    ]
  },
  "turn": {
    "id": "turn",
    "label": "Поворот",
    "type": "движение",
    "family": "Движение",
    "core": "Изменить ориентацию, направление или в отдельных конструкциях состояние.",
    "model": "ORIENTATION(A) → ORIENTATION(B)",
    "metaphor": "Стрелка поворачивается; иногда переключатель меняет состояние.",
    "limits": "Turn on/off — включить/выключить; turn down — отклонить; turn 30 — исполниться 30. Не всегда вращение.",
    "status": "draft",
    "counter": {
      "hypothesis": "TURN всегда означает физический поворот.",
      "example": "The leaves turned yellow.",
      "explanation": "Изменилось качество листьев."
    },
    "practice": {
      "prompt": "Чем turn red и become red похожи?",
      "answer": "Оба ведут к BE red; TURN часто подаёт смену состояния как заметный переход."
    },
    "edges": [
      {
        "to": "change",
        "type": "overlap",
        "why": "TURN меняет направление или состояние"
      },
      {
        "to": "become",
        "type": "overlap",
        "why": "TURN + adjective может вести к BE"
      },
      {
        "to": "on",
        "type": "composition",
        "why": "TURN ON активирует"
      },
      {
        "to": "off",
        "type": "composition",
        "why": "TURN OFF деактивирует"
      }
    ],
    "examples": [
      {
        "en": "Turn left",
        "ru": "Поверни налево",
        "pattern": "TURN + direction",
        "mechanism": "Смена ориентации",
        "transparency": "transparent"
      },
      {
        "en": "Turn red",
        "ru": "Покраснеть",
        "pattern": "TURN + adjective",
        "mechanism": "TURN → BE red",
        "transparency": "metaphorical"
      },
      {
        "en": "Turn off",
        "ru": "Выключить",
        "pattern": "TURN + particle",
        "mechanism": "Перевести в OFF (неактивно)",
        "transparency": "partial"
      },
      {
        "en": "Turn on",
        "ru": "Включить",
        "pattern": "TURN + particle",
        "mechanism": "Перевести в ON (активно)",
        "transparency": "partial"
      }
    ]
  },
  "reach": {
    "id": "reach",
    "label": "Достижение",
    "type": "движение",
    "family": "Движение",
    "core": "Достичь целевой точки, предела или адресата.",
    "model": "PATH → TARGET attained",
    "metaphor": "Конец стрелки касается границы или цели.",
    "limits": "Reach out — связаться/протянуть руку; reach a decision — прийти к решению; не всегда физический маршрут.",
    "status": "draft",
    "counter": {
      "hypothesis": "REACH требует двигаться ногами.",
      "example": "Reach an agreement.",
      "explanation": "Достигается абстрактный результат."
    },
    "practice": {
      "prompt": "Сравни go to the station и reach the station.",
      "answer": "GO задаёт маршрут, REACH выделяет достижение станции."
    },
    "edges": [
      {
        "to": "move",
        "type": "contrast",
        "why": "MOVE описывает путь, REACH конечную точку"
      },
      {
        "to": "get",
        "type": "overlap",
        "why": "GET to a place достигает места"
      },
      {
        "to": "come",
        "type": "contrast",
        "why": "COME задаёт направление к ориентиру"
      }
    ],
    "examples": [
      {
        "en": "Reach the station",
        "ru": "Добраться до станции",
        "pattern": "REACH + target",
        "mechanism": "Достичь цели",
        "transparency": "transparent"
      },
      {
        "en": "Reach an agreement",
        "ru": "Достичь соглашения",
        "pattern": "REACH + result",
        "mechanism": "Достичь абстрактной цели",
        "transparency": "metaphorical"
      },
      {
        "en": "Reach out",
        "ru": "Протянуть руку или связаться",
        "pattern": "REACH + particle",
        "mechanism": "Расширить контакт, отдельное употребление",
        "transparency": "partial"
      }
    ]
  },
  "in": {
    "id": "in",
    "label": "Внутри границ",
    "type": "пространство",
    "family": "Пространство",
    "core": "Задаёт положение внутри области или направление в неё.",
    "model": "IN(X,R)",
    "metaphor": "Точка внутри контура; граница может быть условной.",
    "limits": "In time, in trouble и give in требуют контекста; give in — уступить. IN не обязательно физическое пространство.",
    "status": "dialogue-reviewed",
    "counter": {
      "hypothesis": "IN всегда требует физического контейнера.",
      "example": "I'm in trouble.",
      "explanation": "Область — метафора ситуации."
    },
    "practice": {
      "prompt": "Что меняется при замене OUT на IN в KEEP X OUT?",
      "answer": "Сохранение остаётся, меняется пространственное отношение объекта."
    },
    "edges": [
      {
        "to": "out",
        "type": "opposite",
        "why": "Внутреннее против внешнего"
      },
      {
        "to": "be",
        "type": "composition",
        "why": "BE IN описывает положение"
      },
      {
        "to": "get",
        "type": "composition",
        "why": "GET IN достигает положения"
      },
      {
        "to": "keep",
        "type": "composition",
        "why": "KEEP IN сохраняет положение"
      },
      {
        "to": "let",
        "type": "composition",
        "why": "LET IN допускает вход"
      }
    ],
    "examples": [
      {
        "en": "Be in",
        "ru": "Быть внутри",
        "pattern": "BE + IN",
        "mechanism": "BE IN",
        "transparency": "transparent"
      },
      {
        "en": "Get in",
        "ru": "Попасть внутрь",
        "pattern": "GET + IN",
        "mechanism": "GET → BE IN",
        "transparency": "transparent"
      },
      {
        "en": "Keep him in",
        "ru": "Не выпускать его",
        "pattern": "KEEP + X + IN",
        "mechanism": "KEEP → BE IN(X)",
        "transparency": "transparent"
      },
      {
        "en": "Give in",
        "ru": "Уступить",
        "pattern": "GIVE + IN",
        "mechanism": "Закреплённое значение уступки",
        "transparency": "idiomatic"
      }
    ]
  },
  "out": {
    "id": "out",
    "label": "Вне границ",
    "type": "пространство",
    "family": "Пространство",
    "core": "Задаёт положение за пределами области или выход из неё.",
    "model": "OUT(X,R)",
    "metaphor": "Точка за контуром; граница может быть физической или абстрактной.",
    "limits": "Find out — выяснить; run out — исчерпаться; out может означать недоступность, публикацию, угасание. Не выводить все идиомы автоматически.",
    "status": "dialogue-reviewed",
    "counter": {
      "hypothesis": "OUT всегда физическое перемещение наружу.",
      "example": "Stay out of my business.",
      "explanation": "Граница относится к личным делам, движение не требуется."
    },
    "practice": {
      "prompt": "Почему BE OUT, GET OUT и KEEP OUT не равны?",
      "answer": "OUT общий аргумент; BE фиксирует, GET достигает, KEEP сохраняет положение."
    },
    "edges": [
      {
        "to": "in",
        "type": "opposite",
        "why": "Внешнее против внутреннего"
      },
      {
        "to": "be",
        "type": "composition",
        "why": "BE OUT положение"
      },
      {
        "to": "get",
        "type": "composition",
        "why": "GET OUT достижение"
      },
      {
        "to": "keep",
        "type": "composition",
        "why": "KEEP OUT сохранение"
      },
      {
        "to": "stay",
        "type": "composition",
        "why": "STAY OUT пребывание"
      },
      {
        "to": "let",
        "type": "composition",
        "why": "LET OUT допущение выхода"
      }
    ],
    "examples": [
      {
        "en": "Be out",
        "ru": "Быть снаружи",
        "pattern": "BE + OUT",
        "mechanism": "BE OUT",
        "transparency": "transparent"
      },
      {
        "en": "Get out",
        "ru": "Выйти",
        "pattern": "GET + OUT",
        "mechanism": "GET → BE OUT",
        "transparency": "transparent"
      },
      {
        "en": "Keep out",
        "ru": "Не входить",
        "pattern": "KEEP + OUT",
        "mechanism": "KEEP → BE OUT сохраняется",
        "transparency": "transparent"
      },
      {
        "en": "Let him out",
        "ru": "Выпустить его",
        "pattern": "LET + X + OUT",
        "mechanism": "LET → допустить OUT(X)",
        "transparency": "transparent"
      },
      {
        "en": "Find out",
        "ru": "Выяснить",
        "pattern": "FIND + OUT",
        "mechanism": "Закреплённое значение обнаружения",
        "transparency": "partial"
      },
      {
        "en": "Run out of time",
        "ru": "Исчерпать время",
        "pattern": "RUN OUT OF + resource",
        "mechanism": "Ресурс закончился",
        "transparency": "metaphorical"
      }
    ]
  },
  "up": {
    "id": "up",
    "label": "Вверх",
    "type": "пространство",
    "family": "Пространство",
    "core": "Задаёт направление к верхней позиции; метафорически увеличение или приближение к пределу.",
    "model": "UP: height/scale ↑",
    "metaphor": "Стрелка на вертикальной шкале вверх.",
    "limits": "Wake up, give up, make up имеют самостоятельные значения; UP не гарантирует улучшения или завершения.",
    "status": "draft",
    "counter": {
      "hypothesis": "UP всегда означает улучшение.",
      "example": "Prices went up.",
      "explanation": "Рост цены может быть нежелательным."
    },
    "practice": {
      "prompt": "Как UP в move up и prices go up связано?",
      "answer": "Вертикальное движение переносится на числовую шкалу."
    },
    "edges": [
      {
        "to": "down",
        "type": "opposite",
        "why": "Противоположное направление"
      },
      {
        "to": "go",
        "type": "composition",
        "why": "GO UP — движение или рост"
      },
      {
        "to": "grow",
        "type": "composition",
        "why": "GROW UP — взросление как закреплённая конструкция"
      }
    ],
    "examples": [
      {
        "en": "Go up",
        "ru": "Подняться",
        "pattern": "GO + UP",
        "mechanism": "Движение вверх",
        "transparency": "transparent"
      },
      {
        "en": "Prices go up",
        "ru": "Цены растут",
        "pattern": "GO + UP",
        "mechanism": "Шкала цены ↑",
        "transparency": "metaphorical"
      },
      {
        "en": "Give up",
        "ru": "Сдаться",
        "pattern": "GIVE + UP",
        "mechanism": "Не выводится из простого направления",
        "transparency": "idiomatic"
      }
    ]
  },
  "down": {
    "id": "down",
    "label": "Вниз",
    "type": "пространство",
    "family": "Пространство",
    "core": "Задаёт направление к нижней позиции; метафорически спад уровня.",
    "model": "DOWN: height/scale ↓",
    "metaphor": "Стрелка на вертикальной шкале вниз.",
    "limits": "Get down бывает физическим или эмоциональным; turn down — отклонить; let down — подвести. Не значит неизбежно подавленность.",
    "status": "draft",
    "counter": {
      "hypothesis": "DOWN всегда означает плохое состояние.",
      "example": "Prices went down.",
      "explanation": "Снижение может быть желательным."
    },
    "practice": {
      "prompt": "Почему get down и feel down различаются?",
      "answer": "GET может обозначать переход, FEEL — переживание состояния; конкретное значение зависит от контекста."
    },
    "edges": [
      {
        "to": "up",
        "type": "opposite",
        "why": "Противоположное направление"
      },
      {
        "to": "get",
        "type": "composition",
        "why": "GET DOWN достигает нижнего положения или эмоционального спада"
      },
      {
        "to": "turn",
        "type": "composition",
        "why": "TURN DOWN — в разных контекстах уменьшить или отклонить"
      }
    ],
    "examples": [
      {
        "en": "Get down",
        "ru": "Спуститься, в контексте впасть в уныние",
        "pattern": "GET + DOWN",
        "mechanism": "Достижение нижнего положения, иногда метафорического",
        "transparency": "partial"
      },
      {
        "en": "Turn the volume down",
        "ru": "Убавить громкость",
        "pattern": "TURN + X + DOWN",
        "mechanism": "Шкала громкости ↓",
        "transparency": "metaphorical"
      },
      {
        "en": "Feel down",
        "ru": "Чувствовать себя подавленным",
        "pattern": "FEEL + DOWN",
        "mechanism": "Эмоциональная шкала ниже",
        "transparency": "metaphorical"
      }
    ]
  },
  "on": {
    "id": "on",
    "label": "Контакт / включённость",
    "type": "пространство",
    "family": "Пространство",
    "core": "Задаёт контакт с опорой или активное, продолжающееся отношение в некоторых конструкциях.",
    "model": "ON(X,R) / ACTIVE",
    "metaphor": "Предмет на поверхности или замкнутый переключатель.",
    "limits": "On time, on duty, on the bus, go on — не всегда контакт с поверхностью. Связь между ветвями метафорична.",
    "status": "draft",
    "counter": {
      "hypothesis": "ON всегда означает физически сверху.",
      "example": "The light is on.",
      "explanation": "Речь об активности устройства."
    },
    "practice": {
      "prompt": "Чем put it on the table отличается от turn it on?",
      "answer": "Первое задаёт опору, второе активное состояние."
    },
    "edges": [
      {
        "to": "off",
        "type": "opposite",
        "why": "Контакт/активность против отделения/неактивности"
      },
      {
        "to": "put",
        "type": "composition",
        "why": "PUT X ON может задавать опору"
      },
      {
        "to": "turn",
        "type": "composition",
        "why": "TURN ON активирует"
      }
    ],
    "examples": [
      {
        "en": "Put it on the table",
        "ru": "Положи это на стол",
        "pattern": "PUT + X + ON + surface",
        "mechanism": "Помещение на опору",
        "transparency": "transparent"
      },
      {
        "en": "The light is on",
        "ru": "Свет включён",
        "pattern": "BE + ON",
        "mechanism": "BE ACTIVE",
        "transparency": "partial"
      },
      {
        "en": "Go on",
        "ru": "Продолжать",
        "pattern": "GO + ON",
        "mechanism": "Продолжение действия",
        "transparency": "partial"
      }
    ]
  },
  "off": {
    "id": "off",
    "label": "Отделение / отключённость",
    "type": "пространство",
    "family": "Пространство",
    "core": "Задаёт удаление от опоры, связи или активного состояния.",
    "model": "OFF(X,R) / INACTIVE",
    "metaphor": "Контакт разомкнут, переключатель выключен.",
    "limits": "Off work, off duty, put off, take off — отдельные контексты; не всегда физический отрыв.",
    "status": "draft",
    "counter": {
      "hypothesis": "OFF всегда означает выключенное устройство.",
      "example": "Take your shoes off.",
      "explanation": "Снимается одежда, устройство отсутствует."
    },
    "practice": {
      "prompt": "Как take off и turn off связаны с моделью OFF?",
      "answer": "Первое может означать отделение, второе — прекращение активности; существуют другие значения."
    },
    "edges": [
      {
        "to": "on",
        "type": "opposite",
        "why": "Связь против разрыва"
      },
      {
        "to": "take",
        "type": "composition",
        "why": "TAKE X OFF снимает"
      },
      {
        "to": "turn",
        "type": "composition",
        "why": "TURN OFF отключает"
      }
    ],
    "examples": [
      {
        "en": "Take your shoes off",
        "ru": "Сними обувь",
        "pattern": "TAKE + X + OFF",
        "mechanism": "Отделить обувь от тела",
        "transparency": "transparent"
      },
      {
        "en": "Turn off the light",
        "ru": "Выключи свет",
        "pattern": "TURN + OFF + X",
        "mechanism": "CAUSE INACTIVE",
        "transparency": "partial"
      },
      {
        "en": "Put off the meeting",
        "ru": "Отложить встречу",
        "pattern": "PUT + OFF + event",
        "mechanism": "Перенос события, закреплённое значение",
        "transparency": "idiomatic"
      }
    ]
  },
  "back": {
    "id": "back",
    "label": "Возврат / заднее направление",
    "type": "пространство",
    "family": "Пространство",
    "core": "Задаёт движение к прежней точке, состоянию или в обратном направлении.",
    "model": "PATH → prior reference / rear",
    "metaphor": "Стрелка разворачивается к прежнему ориентиру.",
    "limits": "Back может быть существительным или глаголом поддержки; back down — отступить, back up — поддержать/создать копию и др.",
    "status": "draft",
    "counter": {
      "hypothesis": "BACK всегда означает движение назад спиной.",
      "example": "Give the book back.",
      "explanation": "Возвращается объект, а не тело."
    },
    "practice": {
      "prompt": "Почему go back и give back различаются?",
      "answer": "GO перемещает субъекта, GIVE возвращает объект получателю."
    },
    "edges": [
      {
        "to": "go",
        "type": "composition",
        "why": "GO BACK — движение к прежней точке"
      },
      {
        "to": "give",
        "type": "composition",
        "why": "GIVE BACK — возврат объекта"
      },
      {
        "to": "turn",
        "type": "composition",
        "why": "TURN BACK — сменить направление обратно"
      },
      {
        "to": "away",
        "type": "contrast",
        "why": "AWAY удаляет от ориентира, BACK может возвращать к нему"
      }
    ],
    "examples": [
      {
        "en": "Go back",
        "ru": "Вернуться",
        "pattern": "GO + BACK",
        "mechanism": "Движение к прежнему ориентиру",
        "transparency": "transparent"
      },
      {
        "en": "Give it back",
        "ru": "Верни это",
        "pattern": "GIVE + X + BACK",
        "mechanism": "Вернуть объект",
        "transparency": "transparent"
      },
      {
        "en": "Back down",
        "ru": "Уступить, отступить",
        "pattern": "BACK + DOWN",
        "mechanism": "Отказ от позиции под давлением",
        "transparency": "idiomatic"
      }
    ]
  },
  "away": {
    "id": "away",
    "label": "Удаление",
    "type": "пространство",
    "family": "Пространство",
    "core": "Задаёт удаление от ориентира или отсутствие в нём.",
    "model": "distance(X,R) ↑ / X absent",
    "metaphor": "Стрелка удаляется от исходной точки.",
    "limits": "Away может выражать отсутствие, непрерывное действие (work away) и закреплённые конструкции. Не всегда направление в пространстве.",
    "status": "draft",
    "counter": {
      "hypothesis": "AWAY всегда означает движение прямо сейчас.",
      "example": "She's away this week.",
      "explanation": "Описывается отсутствие."
    },
    "practice": {
      "prompt": "Чем go away и take it away различаются?",
      "answer": "GO удаляет самого субъекта, TAKE — объект."
    },
    "edges": [
      {
        "to": "back",
        "type": "contrast",
        "why": "BACK может возвращать к ориентиру"
      },
      {
        "to": "go",
        "type": "composition",
        "why": "GO AWAY — удалиться"
      },
      {
        "to": "take",
        "type": "composition",
        "why": "TAKE AWAY — убрать объект"
      },
      {
        "to": "leave",
        "type": "overlap",
        "why": "Уход может создавать отсутствие"
      }
    ],
    "examples": [
      {
        "en": "Go away",
        "ru": "Уйти",
        "pattern": "GO + AWAY",
        "mechanism": "Удаление от ориентира",
        "transparency": "transparent"
      },
      {
        "en": "Take it away",
        "ru": "Убери это",
        "pattern": "TAKE + X + AWAY",
        "mechanism": "Удаление объекта",
        "transparency": "transparent"
      },
      {
        "en": "She's away",
        "ru": "Она отсутствует",
        "pattern": "BE + AWAY",
        "mechanism": "BE absent",
        "transparency": "transparent"
      }
    ]
  }
};
const edgeTypes={"result":"Результат","contrast":"Контраст","preservation":"Сохранение","opposite":"Локальная противоположность","overlap":"Пересечение","means":"Способ","causation":"Причинение","permission":"Допущение","composition":"Композиция","perspective":"Разные роли"};
const transparency={"transparent":"Прозрачная","metaphorical":"Метафорическая","partial":"Частично прозрачная","idiomatic":"Идиоматическая"};
const normalize=s=>String(s??'').toLowerCase().trim().replace(/[’‘]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ');
const index=new Map();
for(const b of Object.values(bubbles))for(const x of b.examples){const key=normalize(x.en);if(!index.has(key))index.set(key,{...x,bubbleId:b.id});}
function resolve(phrase){return index.get(normalize(phrase))||null;}
function questions(){return Object.values(bubbles).map(b=>({
question:'Почему пример «'+b.counter.example+'» уточняет модель '+b.id.toUpperCase()+'?',
hint:'Проверь гипотезу: '+b.counter.hypothesis,
correct:b.counter.explanation,
options:[b.counter.explanation,b.counter.hypothesis,...b.edges.slice(0,2).map(e=>'Речь прежде всего о концепте '+e.to.toUpperCase()+': '+bubbles[e.to].label.toLowerCase()+'.')],
explain:b.counter.explanation+' Ядро: '+b.core}));}
function neighbors(id){const b=Object.hasOwn(bubbles,id)?bubbles[id]:null;if(!b)return [];return [...b.edges.map(e=>({...e,direction:'outgoing'})),...Object.values(bubbles).filter(x=>x.id!==id).flatMap(x=>x.edges.filter(e=>e.to===id).map(e=>({...e,to:x.id,direction:'incoming'})))];}
root.SemanticOntology={version:1,bubbles,edgeTypes,transparency,resolve,questions,neighbors,normalize};
})(globalThis);
