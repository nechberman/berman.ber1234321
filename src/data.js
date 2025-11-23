export const INITIAL_SCHEDULE = [
  {
    id: '1',
    day: 'יום שלישי – י״ט כסלו – 9/12/25',
    activities: [
      { id: 's1', time: '10:00', title: 'יציאה מהישיבה', location: 'רח\' חזקיהו שבתאי 25 רמות ירושלים', responsible: 'הרב בידר', status: 'planned' },
      { id: 's2', time: '11:45', title: 'נחל השופט – ארוחת בוקר', location: 'נחל השופט', responsible: 'צוות לוגיסטיקה', status: 'planned' },
      { id: 's3', time: '13:00', title: 'יציאה', location: '', responsible: '', status: 'planned' },
      { id: 's4', time: '13:50', title: 'הגעה לקטרון', location: 'קיבוץ קטרון', responsible: '', status: 'planned' },
      { id: 's5', time: '14:00', title: 'מנחה', location: 'בית כנסת', responsible: 'הרב רוטנר', status: 'planned' },
      { id: 's6', time: '14:30', title: 'ארוחת צהרים', location: 'חדר אוכל', responsible: 'קייטרינג', status: 'planned' },
      { id: 's7', time: '15:30', title: 'קבלת חדרים', location: 'לובי', responsible: 'משרד', status: 'planned' },
      { id: 's8', time: '17:00', title: 'יציאה לשייט', location: 'אוטובוסים', responsible: '', status: 'planned' },
      { id: 's9', time: '18:00', title: 'שייט בכנרת', location: 'טבריה', responsible: 'מפעיל שייט', status: 'planned' },
      { id: 's10', time: '19:00', title: 'יציאה למירון', location: '', responsible: '', status: 'planned' },
      { id: 's11', time: '20:00', title: 'מירון – מעריב + עמוד היומי', location: 'קבר הרשב"י', responsible: 'הרב שפיגל', status: 'planned' },
      { id: 's12', time: '20:45', title: 'חזרה לקטרון', location: '', responsible: '', status: 'planned' },
      { id: 's13', time: '21:30', title: 'ארוחת ערב', location: 'חדר אוכל', responsible: '', status: 'planned' },
      { id: 's14', time: '22:00', title: 'הטורניר הגדול – חלוקת הגביע', location: 'אולם ספורט', responsible: 'רכז חברתי', status: 'planned' },
      { id: 's15', time: '23:30', title: 'כיבוי אורות', location: 'חדרים', responsible: 'כולם', status: 'planned' },
    ]
  },
  {
    id: '2',
    day: 'יום רביעי – כ׳ כסלו – 10/12/25',
    activities: [
      { id: 's16', time: '8:30', title: 'קפה ועוגה', location: 'לובי', responsible: '', status: 'planned' },
      { id: 's17', time: '8:45', title: 'תפילת שחרית', location: 'בית כנסת', responsible: '', status: 'planned' },
      { id: 's18', time: '9:30', title: 'ארוחת בוקר', location: 'חדר אוכל', responsible: '', status: 'planned' },
      { id: 's19', time: '11:00', title: 'יציאה', location: 'אוטובוסים', responsible: '', status: 'planned' },
      { id: 's20', time: '11:30', title: 'נחל ציפורי', location: 'נחל ציפורי', responsible: '', status: 'planned' },
      { id: 's21', time: '12:30', title: 'יציאה לקארטינג', location: '', responsible: '', status: 'planned' },
      { id: 's22', time: '13:00', title: 'קארטינג חיפה', location: 'חיפה', responsible: 'מפעיל קארטינג', status: 'planned' },
      { id: 's23', time: '15:30', title: 'פארק הכט – זיץ / נחל חדרה', location: 'פארק הכט', responsible: '', status: 'planned' },
      { id: 's24', time: '16:00', title: 'יציאה (גמיש)', location: '', responsible: '', status: 'planned' },
      { id: 's25', time: '18:00', title: 'ארוחה – מסעדה', location: 'מסעדה', responsible: '', status: 'planned' },
      { id: 's26', time: '20:30', title: 'חזרה לירושלים', location: '', responsible: 'נהגים', status: 'planned' },
    ]
  }
];

export const INITIAL_ROOMS = [
  { id: '1', number: '1', students: ['ישראל מימון', 'יהונתן אלמקייס', 'שלמה משה מלכה', 'שי הנפלינג', 'משה שפירו'] },
  { id: '2', number: '2', students: ['אוריאל ישורון', 'מיכאל בן ישראל', 'מאיר מריאן', 'בן אוליאל יהודה אריה', 'משה בן אוליעל'] },
  { id: '3', number: '3', students: ['מאיר בר', 'אריאל דרעי', 'עזריאל גליק', 'עלי רויטמן'] },
  { id: '4', number: '4', students: ['יוסף חיים שבתאי', 'עובדיה מימוני', 'נהוראי שמש', 'חיים שאולוב'] },
  { id: '5', number: '5', students: ['טרי אחיה', 'יאיר סיינוב', 'לסרי דניאל', 'סולמונוביץ נתן'] },
  { id: '6', number: '6', students: ['איפרגן שמעון', 'דנינו ינון אליה', 'נחמד דוד', 'מורוז דב בער', 'כליפי אהרון חיים'] },
  { id: '7', number: '7', students: ['אלסרי אלימלך', 'בכר יעקב', 'מלכה אילעי'] },
  { id: '8', number: '8', students: ['קוק שמעון', 'קריטנברג יצחק', 'וייסנשטרן נתן', 'וולודין משה לייב'] },
  { id: '9', number: '9', students: ['קולידצקי חזקי', 'שמעא חיים', 'לב יוסף', 'לוין יעקב חיים', 'נמי יהונתן'] },
  { id: '10', number: '10', students: ['גדעוני משה', 'ועקנין אליהו', 'מושיא אוריאל', 'פלדמן שמואל', 'דוד קארו'] },
  { id: '11', number: '11', students: ['דוד יהונתן', 'פסו אליהו יוסף', 'ישראל בלסן', 'יצחק כהן', 'תורגמן משה'] },
  { id: '12', number: '12', students: ['כהנא ישראל', 'אורלאיבסקי שלמה', 'זולדן יוסף'] },
  { id: '13', number: '13', students: ['נהג'] },
  { id: '14', number: '14 (צוות)', students: ['הרב בידר', 'הרב בצלאל', 'הרב הירשביין'] },
  { id: '15', number: '15 (צוות)', students: ['הרב מילר', 'הרב שפיגל'] },
  { id: '16', number: '16 (צוות)', students: ['הרב רוטנר', 'הרב רוטמן'] },
  { id: '17', number: '17 (צוות)', students: ['הרב מרק', 'הרב אקדמאי'] },
  { id: '18', number: '18 (צוות)', students: ['הרב פנט', 'הרב ורטהיימר'] },
  { id: '19', number: '19 (צוות)', students: ['הרב קוריץ', 'קוריץ'] },
  { id: '20', number: '20 (צוות)', students: ['הרב ברמן', 'ברמן'] },
];

export const INITIAL_STAFF = [
  { id: '1', name: 'משה ברמן', email: 'mb@shtilim.org', phone: '052-7635477' },
  { id: '2', name: 'יהושע בידר', email: '1002226922@haredi.org.il', phone: '052-7646064' },
  { id: '3', name: 'אברהם בקר', email: 'tziviabeker@gmail.com', phone: '052-7108516' },
  { id: '4', name: 'אושרת אוחנה', email: 'ob330391@gmail.com', phone: '054-2821518' },
  { id: '5', name: 'אסתר כהן', email: 'estercohen555@gmail.com', phone: '052-7610620' },
  { id: '6', name: 'אסתר מוסקוביץ', email: 'lwbgiok@gmail.com', phone: '058-3236262' },
  { id: '7', name: 'דוד מרק', email: 'd4158l@gmail.com', phone: '050-4187888' },
  { id: '8', name: 'זהבה אייזרמן', email: 'zshshtilim@gmail.com', phone: '050-4111529' },
  { id: '9', name: 'חגי רוטנר', email: 'chagi107@gmail.com', phone: '052-7608107' },
  { id: '10', name: 'חיה עטר', email: 'atarchaya@gmail.com', phone: '055-6651650' },
  { id: '11', name: 'חיים שנפ', email: 'esti.sh82@gmail.com', phone: '052-7657681' },
  { id: '12', name: 'חננאל אזולאס', email: '3187888@gmail.com', phone: '058-5335116' },
  { id: '13', name: 'טוביה שפיגל', email: 'tuvia.sp@gmail.com', phone: '058-5007080' },
  { id: '14', name: 'יאיר בן מנחם', email: 'yair.benmenahem@gmail.com', phone: '052-8612736' },
  { id: '15', name: 'יהודה אדם', email: 'y0585836160@gmail.com', phone: '053-4653855' },
  { id: '16', name: 'יהושע פנט', email: 'shpanet91@gmail.com', phone: '050-4193392' },
  { id: '17', name: 'יוסף מילר', email: '052768006C@gmail.com', phone: '054-8574279' },
  { id: '18', name: 'יטא מירל בראה', email: 'yitamirelb@gmail.com', phone: '054-6908559' },
  { id: '19', name: 'יצחק אקדמאי', email: 'e0548486654@gmail.com', phone: '054-8486654' },
  { id: '20', name: 'יצחק הוכמן', email: 'hochman.yi@gmail.com', phone: '052-7173788' },
  { id: '21', name: 'יצחק קורקוס', email: 'izakmk@gmail.com', phone: '050-3331055' },
  { id: '22', name: 'ישראל מאיר אהרוני', email: 'a0556703454@gmail.com', phone: '055-6703454' },
  { id: '23', name: 'מנדי קוריץ', email: '0527169118mk@gmail.com', phone: '052-8036200' },
  { id: '24', name: 'מרדכי ורטהיימר', email: 'mottiwer@gmail.com', phone: '053-3116001' },
  { id: '25', name: 'נחמיה מאיר כהן', email: 'nemcohen@gmail.com', phone: '052-7690269' },
  { id: '26', name: 'נפתלי רוטמן', email: 'naftalirotman1@gmail.com', phone: '052-7162724' },
  { id: '27', name: 'נתנאל כהן', email: 'netanelco@gmail.com', phone: '052-3622264' },
  { id: '28', name: 'פנחס הריס', email: 'ph0583216831@gmail.com', phone: '058-3216831' },
  { id: '29', name: 'רפי בצלאל', email: 'refael3975@gmail.com', phone: '050-4193732' },
  { id: '30', name: 'שי גמליאל', email: 'Shayszg@gmail.com', phone: '050-4144811' },
  { id: '31', name: 'שמואל ברזון', email: 'shmuelandayala@gmail.com', phone: '052-3993796' },
  { id: '32', name: 'שמעון טרייסמן', email: 't6779948@gmail.com', phone: '050-4128188' }
];

export const ATTENDANCE_EVENTS = [
  'יציאה מהישיבה',
  'יציאה לכיוון קטרון',
  'תפילת מנחה (יום ג)',
  'יציאה לשייט',
  'יציאה למירון',
  'חזרה לקטרון',
  'תפילת שחרית (יום ד)',
  'יציאה לנחל ציפורי',
  'יציאה לקארטינג',
  'יציאה לפארק הכט',
  'יציאה למסעדה',
  'יציאה לכיוון הישיבה'
];

// Helper to get all students from rooms for attendance
export const getAllStudents = () => {
  let students = [];
  INITIAL_ROOMS.slice(0, 13).forEach(room => { // Exclude staff rooms approx
      room.students.forEach(s => students.push({ name: s, room: room.number }));
  });
  return students;
};
