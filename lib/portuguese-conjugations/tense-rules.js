const stem = 'stem';
const infinitive = 'infinitive';

// The example patterns use falar, comer and partir in that order.
export const tenseRules = {
  present: {
    base: stem,
    en: 'Remove -ar, -er or -ir. Add the present ending for the subject and verb group. Some stems change spelling to keep the same sound, as in conhecer → conheço and dirigir → dirijo.',
    uk: 'Відкиньте -ar, -er або -ir. Додайте закінчення теперішнього часу за особою та групою дієслова. Іноді написання основи змінюється, щоб зберегти звук, як у conhecer → conheço та dirigir → dirijo.',
    example: 'comer → com- + -emos → comemos',
  },
  preterite: {
    base: stem,
    en: 'Add the simple past endings to the stem. In European Portuguese, nós falámos has an accent that distinguishes it from present-tense falamos. Before -ei, some spellings change to keep the same sound: fiquei, cheguei, comecei.',
    uk: 'Додайте до основи закінчення простого минулого часу. У європейській португальській знак наголосу відрізняє минуле nós falámos від теперішнього falamos. Перед -ei написання основи іноді змінюється, щоб зберегти звук: fiquei, cheguei, comecei.',
    example: 'falar → fal- + -ámos → falámos',
  },
  imperfect: {
    base: stem,
    en: 'Add the imperfect endings to the stem. The -ar group uses -ava, while the -er and -ir groups use -ia as their pattern.',
    uk: 'Додайте до основи закінчення імперфекта. Для групи -ar модель починається з -ava, а для -er та -ir — з -ia.',
    example: 'comer → com- + -íamos → comíamos',
  },
  pluperfect: {
    base: stem,
    en: 'Add the simple pluperfect endings to the stem. The vowel before r carries a written accent in the nós and vós forms.',
    uk: 'Додайте до основи закінчення простого давноминулого часу. У формах nós та vós голосна перед r має знак наголосу.',
    example: 'comer → com- + -êramos → comêramos',
  },
  future: {
    base: infinitive,
    en: 'Keep the whole infinitive, including its final r, and add the same future endings for all three groups. Fazer, dizer and trazer have shortened bases: far-, dir- and trar-.',
    uk: 'Залиште весь інфінітив разом із кінцевим r і додайте однакові для трьох груп закінчення майбутнього часу. У fazer, dizer та trazer скорочені основи: far-, dir- і trar-.',
    example: 'comer + -ei → comerei',
  },
  conditional: {
    base: infinitive,
    en: 'Keep the whole infinitive and add the conditional endings. Fazer, dizer and trazer use far-, dir- and trar-, as in the future.',
    uk: 'Залиште весь інфінітив і додайте закінчення умовного способу. У fazer, dizer та trazer основи far-, dir- і trar-, як у майбутньому часі.',
    example: 'comer + -ia → comeria',
  },
  'present-subjunctive': {
    base: stem,
    en: 'Use the stem of the eu form in the present indicative, removing its final -o when it has one. Add e-endings for -ar and a-endings for -er and -ir. Keep the sound with spelling changes such as chego → chegue. Some verbs have their own forms, as in ser → seja.',
    uk: 'Візьміть основу форми eu теперішнього часу дійсного способу, відкинувши кінцеве -o, якщо воно є. Для -ar додайте закінчення з e, а для -er та -ir — з a. Змінюйте написання, щоб зберегти звук, як у chego → chegue. Деякі дієслова мають окремі форми, як ser → seja.',
    example: 'eu como → com- + -a → que eu coma',
  },
  'past-subjunctive': {
    base: stem,
    en: 'For regular verbs, add the endings in the table to the stem. You can also start from the eles form of the simple past: drop -ram and add -sse, -sses, -sse, -ssemos, -sseis or -ssem. The vowel before ss is accented in the nós and vós forms.',
    uk: 'Для правильних дієслів додайте до основи закінчення з таблиці. Можна також узяти форму eles простого минулого часу, відкинути -ram і додати -sse, -sses, -sse, -ssemos, -sseis або -ssem. У формах nós та vós голосна перед ss має знак наголосу.',
    example: 'comeram → come- + -sse → se eu comesse',
  },
  'future-subjunctive': {
    base: infinitive,
    en: 'Start with the eles form of the simple past and remove -am. Add the personal endings below. For regular verbs this base coincides with the infinitive. With fazer, fizeram gives fizer-, so you get quando tu fizeres.',
    uk: 'Візьміть форму eles простого минулого часу й відкиньте -am. Додайте особові закінчення з таблиці. У правильних дієслів ця основа збігається з інфінітивом, а у fazer форма fizeram дає fizer-: quando tu fizeres.',
    example: 'comeram → comer- + -es → quando tu comeres',
  },
  'affirmative-imperative': {
    base: stem,
    en: 'For regular verbs, take the tu and vós forms of the present indicative and remove the final -s. For você, nós and vocês, use the present subjunctive without que. There is no eu form.',
    uk: 'Для правильних дієслів візьміть форми tu та vós теперішнього часу дійсного способу й відкиньте кінцеве -s. Для você, nós та vocês візьміть відповідні форми теперішнього conjuntivo без que. Форми eu немає.',
    example: 'tu comes → come! · que nós comamos → comamos!',
  },
  'negative-imperative': {
    base: stem,
    en: 'Put não before the present subjunctive for the matching person and omit que. The imperative has no eu form.',
    uk: 'Поставте não перед відповідною формою теперішнього conjuntivo й опустіть que. Форми eu немає.',
    example: 'que tu comas → não comas!',
  },
  'personal-infinitive': {
    base: infinitive,
    en: 'Keep the complete infinitive and add the personal endings. Eu and ele, ela or você use the infinitive as it is.',
    uk: 'Залиште весь інфінітив і додайте особові закінчення. Для eu та ele, ela або você форма збігається з інфінітивом.',
    example: 'comer + -mos → para nós comermos',
  },
  infinitive: {
    base: stem,
    en: 'This is the dictionary form. It has no personal endings. The three regular groups end in -ar, -er and -ir. Pôr and compounds such as compor have a different infinitive ending.',
    uk: 'Це словникова форма без особових закінчень. Три групи правильних дієслів мають закінчення -ar, -er та -ir. У pôr і похідних від нього, як-от compor, інше закінчення інфінітива.',
    example: 'fal- + -ar → falar',
  },
  gerund: {
    base: stem,
    en: 'Remove the infinitive ending and add -ando, -endo or -indo, depending on the verb group. The gerund has one form for all subjects.',
    uk: 'Відкиньте закінчення інфінітива й додайте -ando, -endo або -indo залежно від групи дієслова. Герундій має одну форму для всіх осіб.',
    example: 'comer → com- + -endo → comendo',
  },
  participle: {
    base: stem,
    en: 'Add -ado for -ar verbs or -ido for -er and -ir verbs. Some verbs have an irregular participle, such as fazer → feito. In compound tenses with ter, the participle stays in the same form.',
    uk: 'Додайте -ado до основи дієслова на -ar або -ido до основи дієслова на -er чи -ir. У деяких дієслів дієприкметник неправильний, як fazer → feito. У складених часах із ter дієприкметник має однакову форму для всіх осіб.',
    example: 'comer → com- + -ido → comido',
  },
};

export const compoundFormation = {
  en: 'Conjugate ter as shown below, then add the past participle of the main verb. For a regular participle, remove -ar, -er or -ir and add -ado, -ido or -ido respectively. The participle stays the same for every subject.',
  uk: 'Утворіть форму ter за таблицею й додайте дієприкметник минулого часу основного дієслова. Для правильного дієприкметника замініть -ar, -er або -ir на -ado, -ido або -ido відповідно. Дієприкметник має однакову форму для всіх осіб.',
};
