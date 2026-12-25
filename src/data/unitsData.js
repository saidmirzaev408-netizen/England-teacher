// Complete CEFR A1 - C2 Curriculum: Sequential Units + Present Simple & Past Simple
import { HIGHER_UNITS } from './higherUnitsData';

export const A1_UNITS = [
  {
    id: 'unit-1',
    number: 1,
    title: 'Greetings & Introductions',
    ruTitle: 'Приветствия и знакомство',
    uzTitle: 'Salomlashish va tanishish',
    level: 'A1',
    tenseTag: 'A1 Basics',
    words: [
      { id: 'u1-1', en: 'hello', ipa: '/həˈloʊ/', ru: 'привет / здравствуйте', uz: 'salom / assalomu alaykum', example: 'Hello! My name is Said.' },
      { id: 'u1-2', en: 'good morning', ipa: '/ɡʊd ˈmɔːr.nɪŋ/', ru: 'доброе утро', uz: 'xayrli tong', example: 'Good morning, teacher!' },
      { id: 'u1-3', en: 'good evening', ipa: '/ɡʊd ˈiːv.nɪŋ/', ru: 'добрый вечер', uz: 'xayrli kech', example: 'Good evening, my friends.' },
      { id: 'u1-4', en: 'goodbye', ipa: '/ɡʊdˈbaɪ/', ru: 'до свидания / пока', uz: 'xayr', example: 'Goodbye! See you tomorrow.' },
      { id: 'u1-5', en: 'please', ipa: '/pliːz/', ru: 'пожалуйста', uz: 'iltimos', example: 'Water, please.' },
      { id: 'u1-6', en: 'thank you', ipa: '/ˈθæŋk juː/', ru: 'спасибо', uz: 'rahmat', example: 'Thank you very much!' },
      { id: 'u1-7', en: 'sorry', ipa: '/ˈsɒr.i/', ru: 'извините / прости', uz: 'kechirasiz / uzr', example: 'Sorry, I am late.' },
      { id: 'u1-8', en: 'yes / no', ipa: '/jes / noʊ/', ru: 'да / нет', uz: 'ha / yo‘q', example: 'Yes, I speak a little English.' },
      { id: 'u1-9', en: 'name', ipa: '/neɪm/', ru: 'имя', uz: 'ism', example: 'What is your name?' },
      { id: 'u1-10', en: 'nice to meet you', ipa: '/naɪs tuː miːt juː/', ru: 'приятно познакомиться', uz: 'tanishganimdan xursandman', example: 'Hi Anna, nice to meet you!' }
    ]
  },
  {
    id: 'unit-2',
    number: 2,
    title: 'Days, Time & Calendar',
    ruTitle: 'Дни, время и календарь',
    uzTitle: 'Kunlar, vaqt va kalendar',
    level: 'A1',
    tenseTag: 'A1 Time',
    words: [
      { id: 'u2-1', en: 'today', ipa: '/təˈdeɪ/', ru: 'сегодня', uz: 'bugun', example: 'Today is a good day.' },
      { id: 'u2-2', en: 'tomorrow', ipa: '/təˈmɒr.oʊ/', ru: 'завтра', uz: 'ertaga', example: 'See you tomorrow!' },
      { id: 'u2-3', en: 'yesterday', ipa: '/ˈjes.tə.deɪ/', ru: 'вчера', uz: 'kecha', example: 'Yesterday I stayed at home.' },
      { id: 'u2-4', en: 'morning', ipa: '/ˈmɔːr.nɪŋ/', ru: 'утро', uz: 'ertalab / tong', example: 'I drink tea in the morning.' },
      { id: 'u2-5', en: 'afternoon', ipa: '/ˌɑːf.təˈnuːn/', ru: 'день (после обеда)', uz: 'tushdan keyin', example: 'I study in the afternoon.' },
      { id: 'u2-6', en: 'evening', ipa: '/ˈiːv.nɪŋ/', ru: 'вечер', uz: 'kechqurun', example: 'We watch TV in the evening.' },
      { id: 'u2-7', en: 'night', ipa: '/naɪt/', ru: 'ночь', uz: 'tun', example: 'Good night! Sleep well.' },
      { id: 'u2-8', en: 'day', ipa: '/deɪ/', ru: 'день', uz: 'kun', example: 'I learn English every day.' },
      { id: 'u2-9', en: 'week', ipa: '/wiːk/', ru: 'неделя', uz: 'hafta', example: 'There are seven days in a week.' },
      { id: 'u2-10', en: 'time', ipa: '/taɪm/', ru: 'время', uz: 'vaqt', example: 'What time is it now?' }
    ]
  },
  {
    id: 'unit-3',
    number: 3,
    title: 'Family & People',
    ruTitle: 'Семья и люди',
    uzTitle: 'Oila va insonlar',
    level: 'A1',
    tenseTag: 'A1 People',
    words: [
      { id: 'u3-1', en: 'family', ipa: '/ˈfæm.əl.i/', ru: 'семья', uz: 'oila', example: 'I love my family.' },
      { id: 'u3-2', en: 'mother', ipa: '/ˈmʌð.ər/', ru: 'мама', uz: 'ona', example: 'My mother is very kind.' },
      { id: 'u3-3', en: 'father', ipa: '/ˈfɑː.ðər/', ru: 'папа', uz: 'ota', example: 'My father works every day.' },
      { id: 'u3-4', en: 'brother', ipa: '/ˈbrʌð.ər/', ru: 'брат', uz: 'aka / uka', example: 'I have one brother.' },
      { id: 'u3-5', en: 'sister', ipa: '/ˈsɪs.tər/', ru: 'сестра', uz: 'opa / singil', example: 'My sister studies English.' },
      { id: 'u3-6', en: 'friend', ipa: '/frend/', ru: 'друг', uz: 'do‘st', example: 'He is my best friend.' },
      { id: 'u3-7', en: 'teacher', ipa: '/ˈtiː.tʃər/', ru: 'учитель', uz: 'o‘qituvchi', example: 'Anna is my English teacher.' },
      { id: 'u3-8', en: 'student', ipa: '/ˈstjuː.dənt/', ru: 'студент / ученик', uz: 'talaba / o‘quvchi', example: 'I am a good student.' },
      { id: 'u3-9', en: 'man', ipa: '/mæn/', ru: 'мужчина', uz: 'erkak', example: 'That man is my uncle.' },
      { id: 'u3-10', en: 'woman', ipa: '/ˈwʊm.ən/', ru: 'женщина', uz: 'ayol', example: 'This woman is a doctor.' }
    ]
  },
  {
    id: 'unit-4',
    number: 4,
    title: 'Daily Verbs (Present Simple)',
    ruTitle: 'Глаголы дня (Present Simple)',
    uzTitle: 'Kundalik fe’llar (Present Simple)',
    level: 'A1',
    tenseTag: 'Present Simple',
    words: [
      { id: 'u4-1', en: 'wake up', ipa: '/weɪk ʌp/', ru: 'просыпаться', uz: 'uyg‘onmoq', example: 'I wake up at 7 a.m.' },
      { id: 'u4-2', en: 'eat', ipa: '/iːt/', ru: 'есть / кушать', uz: 'yemoq', example: 'I eat breakfast at 8 a.m.' },
      { id: 'u4-3', en: 'drink', ipa: '/drɪŋk/', ru: 'пить', uz: 'ichmoq', example: 'She drinks tea every morning.' },
      { id: 'u4-4', en: 'go', ipa: '/ɡoʊ/', ru: 'идти / ехать', uz: 'bormoq', example: 'We go to school by bus.' },
      { id: 'u4-5', en: 'work', ipa: '/wɜːrk/', ru: 'работать', uz: 'ishlamoq', example: 'He works in an office.' },
      { id: 'u4-6', en: 'study', ipa: '/ˈstʌd.i/', ru: 'учиться', uz: 'o‘qimoq / o‘rganmoq', example: 'I study English every day.' },
      { id: 'u4-7', en: 'read', ipa: '/riːd/', ru: 'читать', uz: 'o‘qimoq (kitob)', example: 'She reads a book at night.' },
      { id: 'u4-8', en: 'write', ipa: '/raɪt/', ru: 'писать', uz: 'yozmoq', example: 'I write new words in my notebook.' },
      { id: 'u4-9', en: 'speak', ipa: '/spiːk/', ru: 'говорить', uz: 'gapirmoq', example: 'They speak Russian and English.' },
      { id: 'u4-10', en: 'sleep', ipa: '/sliːp/', ru: 'спать', uz: 'uxlamoq', example: 'I sleep eight hours every night.' }
    ]
  },
  {
    id: 'unit-5',
    number: 5,
    title: 'Food & Drinks',
    ruTitle: 'Еда и напитки',
    uzTitle: 'Ovqat va ichimliklar',
    level: 'A1',
    tenseTag: 'A1 Food',
    words: [
      { id: 'u5-1', en: 'water', ipa: '/ˈwɔː.tər/', ru: 'вода', uz: 'suv', example: 'I drink water every day.' },
      { id: 'u5-2', en: 'tea', ipa: '/tiː/', ru: 'чай', uz: 'choy', example: 'Do you like green tea?' },
      { id: 'u5-3', en: 'coffee', ipa: '/ˈkɒf.i/', ru: 'кофе', uz: 'qahva', example: 'He drinks hot coffee.' },
      { id: 'u5-4', en: 'bread', ipa: '/bred/', ru: 'хлеб', uz: 'non', example: 'We buy fresh bread.' },
      { id: 'u5-5', en: 'apple', ipa: '/ˈæp.əl/', ru: 'яблоко', uz: 'olma', example: 'She eats a red apple.' },
      { id: 'u5-6', en: 'milk', ipa: '/mɪlk/', ru: 'молоко', uz: 'sut', example: 'Children drink milk.' },
      { id: 'u5-7', en: 'breakfast', ipa: '/ˈbrek.fəst/', ru: 'завтрак', uz: 'nonushta', example: 'Breakfast is ready!' },
      { id: 'u5-8', en: 'lunch', ipa: '/lʌntʃ/', ru: 'обед', uz: 'tushlik', example: 'We have lunch at 1 p.m.' },
      { id: 'u5-9', en: 'dinner', ipa: '/ˈdɪn.ər/', ru: 'ужин', uz: 'kechki ovqat', example: 'Dinner is very tasty.' },
      { id: 'u5-10', en: 'food', ipa: '/fuːd/', ru: 'еда', uz: 'ovqat', example: 'I like Uzbek food.' }
    ]
  },
  {
    id: 'unit-6',
    number: 6,
    title: 'Home & Everyday Things',
    ruTitle: 'Дом и вещи вокруг нас',
    uzTitle: 'Uy va kundalik buyumlar',
    level: 'A1',
    tenseTag: 'A1 Home',
    words: [
      { id: 'u6-1', en: 'house', ipa: '/haʊs/', ru: 'дом', uz: 'uy', example: 'This is my house.' },
      { id: 'u6-2', en: 'room', ipa: '/ruːm/', ru: 'комната', uz: 'xona', example: 'My room is clean and big.' },
      { id: 'u6-3', en: 'kitchen', ipa: '/ˈkɪtʃ.ən/', ru: 'кухня', uz: 'oshxona', example: 'Mom is in the kitchen.' },
      { id: 'u6-4', en: 'table', ipa: '/ˈteɪ.bəl/', ru: 'стол', uz: 'stol', example: 'The book is on the table.' },
      { id: 'u6-5', en: 'chair', ipa: '/tʃer/', ru: 'стул', uz: 'stul', example: 'Please sit on the chair.' },
      { id: 'u6-6', en: 'bed', ipa: '/bed/', ru: 'кровать', uz: 'karavot', example: 'I go to bed at 11 p.m.' },
      { id: 'u6-7', en: 'door', ipa: '/dɔːr/', ru: 'дверь', uz: 'eshik', example: 'Please open the door.' },
      { id: 'u6-8', en: 'window', ipa: '/ˈwɪn.doʊ/', ru: 'окно', uz: 'deraza', example: 'Close the window, please.' },
      { id: 'u6-9', en: 'book', ipa: '/bʊk/', ru: 'книга', uz: 'kitob', example: 'This English book is easy.' },
      { id: 'u6-10', en: 'phone', ipa: '/foʊn/', ru: 'телефон', uz: 'telefon', example: 'Where is my phone?' }
    ]
  },
  {
    id: 'unit-7',
    number: 7,
    title: 'City, Places & Transport',
    ruTitle: 'Город, места и транспорт',
    uzTitle: 'Shahar, joylar va transport',
    level: 'A1',
    tenseTag: 'A1 City',
    words: [
      { id: 'u7-1', en: 'city', ipa: '/ˈsɪt.i/', ru: 'город', uz: 'shahar', example: 'London is a big city.' },
      { id: 'u7-2', en: 'street', ipa: '/striːt/', ru: 'улица', uz: 'ko‘cha', example: 'I live on a quiet street.' },
      { id: 'u7-3', en: 'school', ipa: '/skuːl/', ru: 'школа', uz: 'maktab', example: 'My brother goes to school.' },
      { id: 'u7-4', en: 'shop', ipa: '/ʃɒp/', ru: 'магазин', uz: 'do‘kon', example: 'The shop is open now.' },
      { id: 'u7-5', en: 'park', ipa: '/pɑːrk/', ru: 'парк', uz: 'bog‘ / park', example: 'We walk in the park.' },
      { id: 'u7-6', en: 'cafe', ipa: '/ˈkæf.eɪ/', ru: 'кафе', uz: 'kafe', example: 'Let us meet at the cafe.' },
      { id: 'u7-7', en: 'bus', ipa: '/bʌs/', ru: 'автобус', uz: 'avtobus', example: 'The red bus is here.' },
      { id: 'u7-8', en: 'car', ipa: '/kɑːr/', ru: 'машина', uz: 'mashina', example: 'He has a black car.' },
      { id: 'u7-9', en: 'train', ipa: '/treɪn/', ru: 'поезд', uz: 'poyezd', example: 'The train is very fast.' },
      { id: 'u7-10', en: 'home', ipa: '/hoʊm/', ru: 'дом / домой', uz: 'uy / uyga', example: 'I go home after work.' }
    ]
  },
  {
    id: 'unit-8',
    number: 8,
    title: 'Simple Adjectives & Opposites',
    ruTitle: 'Простые прилагательные',
    uzTitle: 'Oddiy sifatlar va qarama-qarshiliklar',
    level: 'A1',
    tenseTag: 'A1 Adjectives',
    words: [
      { id: 'u8-1', en: 'big', ipa: '/bɪɡ/', ru: 'большой', uz: 'katta', example: 'London is a big city.' },
      { id: 'u8-2', en: 'small', ipa: '/smɔːl/', ru: 'маленький', uz: 'kichik', example: 'I have a small bag.' },
      { id: 'u8-3', en: 'good', ipa: '/ɡʊd/', ru: 'хороший', uz: 'yaxshi', example: 'You are doing a good job!' },
      { id: 'u8-4', en: 'bad', ipa: '/bæd/', ru: 'плохой', uz: 'yomon', example: 'The weather is bad today.' },
      { id: 'u8-5', en: 'hot', ipa: '/hɒt/', ru: 'горячий / жаркий', uz: 'issiq', example: 'The tea is very hot.' },
      { id: 'u8-6', en: 'cold', ipa: '/koʊld/', ru: 'холодный', uz: 'sovuq', example: 'It is cold in winter.' },
      { id: 'u8-7', en: 'new', ipa: '/njuː/', ru: 'новый', uz: 'yangi', example: 'I learn new words every day.' },
      { id: 'u8-8', en: 'old', ipa: '/oʊld/', ru: 'старый', uz: 'eski / qari', example: 'This building is very old.' },
      { id: 'u8-9', en: 'happy', ipa: '/ˈhæp.i/', ru: 'счастливый / рад', uz: 'baxtli / xursand', example: 'I am happy to study here.' },
      { id: 'u8-10', en: 'easy', ipa: '/ˈiː.zi/', ru: 'лёгкий / простой', uz: 'oson', example: 'English is easy with practice!' }
    ]
  },
  {
    id: 'unit-9',
    number: 9,
    title: 'Weather & Nature',
    ruTitle: 'Погода и природа',
    uzTitle: 'Ob-havo va tabiat',
    level: 'A1',
    tenseTag: 'A1 Nature',
    words: [
      { id: 'u9-1', en: 'sun', ipa: '/sʌn/', ru: 'солнце', uz: 'quyosh', example: 'The sun is bright today.' },
      { id: 'u9-2', en: 'rain', ipa: '/reɪn/', ru: 'дождь', uz: 'yomg‘ir', example: 'I like the rain in London.' },
      { id: 'u9-3', en: 'snow', ipa: '/snoʊ/', ru: 'снег', uz: 'qor', example: 'Look at the white snow!' },
      { id: 'u9-4', en: 'wind', ipa: '/wɪnd/', ru: 'ветер', uz: 'shamol', example: 'The wind is strong today.' },
      { id: 'u9-5', en: 'sky', ipa: '/skaɪ/', ru: 'небо', uz: 'osmon', example: 'The sky is blue.' },
      { id: 'u9-6', en: 'tree', ipa: '/triː/', ru: 'дерево', uz: 'daraxt', example: 'There is a green tree in the park.' },
      { id: 'u9-7', en: 'flower', ipa: '/ˈflaʊ.ər/', ru: 'цветок', uz: 'gul', example: 'This flower is beautiful.' },
      { id: 'u9-8', en: 'warm', ipa: '/wɔːrm/', ru: 'тёплый', uz: 'iliq', example: 'Spring is warm and nice.' },
      { id: 'u9-9', en: 'summer', ipa: '/ˈsʌm.ər/', ru: 'лето', uz: 'yoz', example: 'I love summer holidays.' },
      { id: 'u9-10', en: 'winter', ipa: '/ˈwɪn.tər/', ru: 'зима', uz: 'qish', example: 'Winter is cold and snowy.' }
    ]
  },
  {
    id: 'unit-10',
    number: 10,
    title: 'Clothes, Shopping & Money',
    ruTitle: 'Одежда, покупки и деньги',
    uzTitle: 'Kiyimlar, xarid va pul',
    level: 'A1',
    tenseTag: 'A1 Shopping',
    words: [
      { id: 'u10-1', en: 'shirt', ipa: '/ʃɜːrt/', ru: 'рубашка', uz: 'ko‘ylak', example: 'I like your white shirt.' },
      { id: 'u10-2', en: 'shoes', ipa: '/ʃuːz/', ru: 'обувь / туфли', uz: 'oyoq kiyim', example: 'These black shoes are new.' },
      { id: 'u10-3', en: 'jacket', ipa: '/ˈdʒæk.ɪt/', ru: 'куртка', uz: 'kurtka', example: 'Wear a warm jacket today.' },
      { id: 'u10-4', en: 'hat', ipa: '/hæt/', ru: 'шапка / шляпа', uz: 'bosh kiyim / shlyapa', example: 'He has a nice hat.' },
      { id: 'u10-5', en: 'bag', ipa: '/bæɡ/', ru: 'сумка', uz: 'sumka', example: 'My book is in the bag.' },
      { id: 'u10-6', en: 'buy', ipa: '/baɪ/', ru: 'покупать', uz: 'sotib olmoq', example: 'I want to buy a notebook.' },
      { id: 'u10-7', en: 'price', ipa: '/praɪs/', ru: 'цена', uz: 'narx', example: 'What is the price of this tea?' },
      { id: 'u10-8', en: 'cheap', ipa: '/tʃiːp/', ru: 'дешёвый', uz: 'arzon', example: 'This cafe is very cheap.' },
      { id: 'u10-9', en: 'expensive', ipa: '/ɪkˈspen.sɪv/', ru: 'дорогой', uz: 'qimmat', example: 'That watch is expensive.' },
      { id: 'u10-10', en: 'money', ipa: '/ˈmʌn.i/', ru: 'деньги', uz: 'pul', example: 'I save money for travel.' }
    ]
  },
  {
    id: 'unit-11',
    number: 11,
    title: 'Hobbies, Sports & Free Time',
    ruTitle: 'Хобби, спорт и свободное время',
    uzTitle: 'Qiziqishlar, sport va bo‘sh vaqt',
    level: 'A1',
    tenseTag: 'A1 Free Time',
    words: [
      { id: 'u11-1', en: 'hobby', ipa: '/ˈhɒb.i/', ru: 'хобби / увлечение', uz: 'sevimli mashg‘ulot', example: 'Reading is my favorite hobby.' },
      { id: 'u11-2', en: 'music', ipa: '/ˈmjuː.zɪk/', ru: 'музыка', uz: 'musiqa', example: 'She listens to music every day.' },
      { id: 'u11-3', en: 'movie', ipa: '/ˈmuː.vi/', ru: 'фильм', uz: 'kino / film', example: 'We watch a movie on Sunday.' },
      { id: 'u11-4', en: 'football', ipa: '/ˈfʊt.bɔːl/', ru: 'футбол', uz: 'futbol', example: 'He plays football with friends.' },
      { id: 'u11-5', en: 'swim', ipa: '/swɪm/', ru: 'плавать', uz: 'suzmoq', example: 'I can swim very well.' },
      { id: 'u11-6', en: 'run', ipa: '/rʌn/', ru: 'бегать', uz: 'yugurmoq', example: 'They run in the park every morning.' },
      { id: 'u11-7', en: 'cook', ipa: '/kʊk/', ru: 'готовить еду', uz: 'ovqat pishirmoq', example: 'I like to cook dinner.' },
      { id: 'u11-8', en: 'travel', ipa: '/ˈtræv.əl/', ru: 'путешествовать', uz: 'sayohat qilmoq', example: 'We love to travel in summer.' },
      { id: 'u11-9', en: 'photo', ipa: '/ˈfoʊ.toʊ/', ru: 'фотография', uz: 'rasm / surat', example: 'Let us take a photo here!' },
      { id: 'u11-10', en: 'game', ipa: '/ɡeɪm/', ru: 'игра', uz: 'o‘yin', example: 'This English game is fun.' }
    ]
  },
  {
    id: 'unit-12',
    number: 12,
    title: 'Past Verbs (Past Simple A1)',
    ruTitle: 'Прошедшее время (Past Simple)',
    uzTitle: 'O‘tgan zamon fe’llari (Past Simple)',
    level: 'A1',
    tenseTag: 'Past Simple',
    words: [
      { id: 'u12-1', en: 'went (go)', ipa: '/went/', ru: 'ходил / пошёл', uz: 'bordi', example: 'Yesterday I went to school.' },
      { id: 'u12-2', en: 'saw (see)', ipa: '/sɔː/', ru: 'видел', uz: 'ko‘rdi', example: 'I saw my friend yesterday.' },
      { id: 'u12-3', en: 'did (do)', ipa: '/dɪd/', ru: 'делал / сделал', uz: 'qildi', example: 'She did her homework.' },
      { id: 'u12-4', en: 'had (have)', ipa: '/hæd/', ru: 'имел / был', uz: 'bor edi / qildi', example: 'We had a good lesson.' },
      { id: 'u12-5', en: 'ate (eat)', ipa: '/eɪt/', ru: 'ел / съел', uz: 'yedi', example: 'He ate an apple.' },
      { id: 'u12-6', en: 'drank (drink)', ipa: '/dræŋk/', ru: 'пил / выпил', uz: 'ichdi', example: 'I drank hot tea.' },
      { id: 'u12-7', en: 'bought (buy)', ipa: '/bɔːt/', ru: 'купил', uz: 'sotib oldi', example: 'She bought a new book.' },
      { id: 'u12-8', en: 'came (come)', ipa: '/keɪm/', ru: 'пришёл', uz: 'keldi', example: 'My friend came home.' },
      { id: 'u12-9', en: 'spoke (speak)', ipa: '/spoʊk/', ru: 'говорил', uz: 'gapirdi', example: 'I spoke English yesterday.' },
      { id: 'u12-10', en: 'wrote (write)', ipa: '/roʊt/', ru: 'написал', uz: 'yozdi', example: 'He wrote five words.' }
    ]
  }
];

export const UNITS = [...A1_UNITS, ...HIGHER_UNITS];
export const CEFR_LEVELS = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const IRREGULAR_VERBS = [
  { v1: 'go', v2: 'went', ru: 'идти / ехать', uz: 'bormoq', ex: 'I went to school yesterday.' },
  { v1: 'see', v2: 'saw', ru: 'видеть', uz: 'ko‘rmoq', ex: 'She saw a big park.' },
  { v1: 'do', v2: 'did', ru: 'делать', uz: 'qilmoq', ex: 'I did my homework.' },
  { v1: 'have', v2: 'had', ru: 'иметь', uz: 'ega bo‘lmoq', ex: 'We had breakfast at 8.' },
  { v1: 'make', v2: 'made', ru: 'делать / готовить', uz: 'tayyorlamoq', ex: 'He made hot tea.' },
  { v1: 'take', v2: 'took', ru: 'брать', uz: 'olmoq', ex: 'They took a bus.' },
  { v1: 'buy', v2: 'bought', ru: 'покупать', uz: 'sotib olmoq', ex: 'I bought a new book.' },
  { v1: 'speak', v2: 'spoke', ru: 'говорить', uz: 'gapirmoq', ex: 'We spoke English today.' },
  { v1: 'write', v2: 'wrote', ru: 'писать', uz: 'yozmoq', ex: 'She wrote ten words.' },
  { v1: 'eat', v2: 'ate', ru: 'есть', uz: 'yemoq', ex: 'He ate an apple.' },
  { v1: 'drink', v2: 'drank', ru: 'пить', uz: 'ichmoq', ex: 'I drank cold water.' },
  { v1: 'come', v2: 'came', ru: 'приходить', uz: 'kelmoq', ex: 'My friend came home.' }
];

export const TENSE_COMPARISON = [
  {
    type: 'Утверждение (+)',
    present: 'I go to school every day.',
    presentRu: 'Я хожу в школу каждый день.',
    past: 'I went to school yesterday.',
    pastRu: 'Я ходил в школу вчера.'
  },
  {
    type: 'He / She (+)',
    present: 'She reads a book every night.',
    presentRu: 'Она читает книгу каждый вечер.',
    past: 'She read a book last night.',
    pastRu: 'Она читала книгу вчера вечером.'
  },
  {
    type: 'Отрицание (-)',
    present: "I don't drink coffee.",
    presentRu: 'Я не пью кофе.',
    past: "I didn't drink coffee yesterday.",
    pastRu: 'Я не пил кофе вчера.'
  },
  {
    type: 'Вопрос (?)',
    present: 'Do you speak English?',
    presentRu: 'Ты говоришь по-английски?',
    past: 'Did you speak English yesterday?',
    pastRu: 'Ты говорил по-английски вчера?'
  }
];

export const TENSE_QUIZ = [
  {
    q: 'She ___ tea every morning.',
    options: ['drink', 'drinks', 'drank', 'drinking'],
    correct: 1,
    tense: 'Present Simple (A1)',
    expRu: '"Every morning" — привычка → Present Simple. С "she" добавляем -s: drinks.',
    expUz: '"Every morning" — har kungi odat → Present Simple. "She" bilan -s qo‘shiladi: drinks.'
  },
  {
    q: 'Yesterday I ___ to the park.',
    options: ['go', 'goes', 'went', 'going'],
    correct: 2,
    tense: 'Past Simple (A1)',
    expRu: 'Слово "yesterday" — прошлое → Past Simple. 2-я форма глагола go — went.',
    expUz: '"Yesterday" (kecha) → Past Simple. "Go" fe’lining 2-shakli — went.'
  },
  {
    q: '___ you ___ breakfast yesterday?',
    options: ['Do / had', 'Did / have', 'Did / had', 'Does / have'],
    correct: 1,
    tense: 'Past Simple (A1)',
    expRu: 'В вопросе Past Simple используем Did + 1-я форма глагола (have).',
    expUz: 'Past Simple savolida "Did" + 1-shakl (have) ishlatiladi.'
  },
  {
    q: 'He ___ like cold water.',
    options: ["don't", "doesn't", "didn't liked", 'is not'],
    correct: 1,
    tense: 'Present Simple (A1)',
    expRu: 'Для "he" в отрицании Present Simple нужно "doesn\'t": "He doesn\'t like".',
    expUz: '"He" bilan Present Simple inkorida "doesn\'t" ishlatiladi.'
  },
  {
    q: 'We ___ a new book yesterday.',
    options: ['buy', 'buys', 'bought', 'buyed'],
    correct: 2,
    tense: 'Past Simple (A1)',
    expRu: '"Yesterday" — Past Simple. Глагол buy — неправильный: buy → bought.',
    expUz: '"Yesterday" — Past Simple. "Buy" noto‘g‘ri fe’l: buy → bought.'
  },
  {
    q: 'My brother ___ up at 7 a.m. every day.',
    options: ['wake', 'wakes', 'woke', 'waking'],
    correct: 1,
    tense: 'Present Simple (A1)',
    expRu: '"Every day" — Present Simple. Для he (my brother) добавляем -s: wakes.',
    expUz: '"Every day" — Present Simple. "My brother" (he) bilan -s qo‘shiladi: wakes.'
  },
  {
    q: "I ___ to school yesterday.",
    options: ["didn't went", "didn't go", "don't go", "wasn't go"],
    correct: 1,
    tense: 'Past Simple (A1)',
    expRu: 'После "didn\'t" глагол всегда в 1-й форме: "didn\'t go".',
    expUz: '"Didn\'t" dan keyin fe’l 1-shaklda bo‘ladi: "didn\'t go".'
  },
  {
    q: '___ she study English?',
    options: ['Do', 'Does', 'Did she studied', 'Is'],
    correct: 1,
    tense: 'Present Simple (A1)',
    expRu: 'В вопросе Present Simple для "she" используем "Does": "Does she study English?".',
    expUz: 'Present Simple savolida "she" bilan "Does" qo‘yiladi.'
  }
];
