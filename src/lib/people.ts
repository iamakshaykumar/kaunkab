import type { Lang } from '../i18n';
import { formatYear } from './dates';

/**
 * Everyone who has an article of their own, grouped by what they are known for: the /kaun/ page.
 * `short` labels the filter; `top` is who shows before the group is opened (well known, with a good picture; empty = everyone).
 * After adding an article about a person, add its slug to one group here (tests/people.test.ts checks the slugs).
 */
export const PEOPLE_GROUPS: { id: string; hi: string; en: string; short: { hi: string; en: string }; top: string[]; slugs: string[] }[] = [
  {
    id: 'shasak', hi: 'राजा और रानियाँ', en: 'Kings and queens',
    short: { hi: 'राजा-रानी', en: 'Rulers' },
    top: `
      rajaraja-chol prithviraj-chauhan razia-sultan krishnadevaraya akbar maharana-pratap jahangir nurjahan shahjahan
      shivaji-ka-rajyabhishek maharani-tarabai rani-lakshmibai
    `.trim().split(/\s+/),
    slugs: `
      alauddin-khilji aliya-rama-raya amoghvarsha-rashtrakut ahilyabai-holkar akbar avantivarman-kashmir babur-aur-baburnama
      bahadur-shah-pratham bahadur-shah-zafar bahlul-lodi balban aurangzeb-ka-shasan bindusar chand-bibi chandragupt-maurya
      chandragupt-pratham chandragupt-vikramaditya chhatrasal-bundela devapala-pal devaraya-dwitiya dharmapal-pal duleep-singh
      firoz-shah-tughlaq ganapatideva-kakatiya gautamiputra-satkarni ghiyasuddin-tughlaq-tughlaqabad gondophares
      hammir-dev-ranthambore humayun-ka-nirvasan hyder-ali iltutmish jahangir jai-singh-aur-jantar-mantar jalaluddin-khilji
      kangra-sansar-chand kanishk-aur-kushan-samrajya karikal-chol-kallanai keladi-chennamma kharavel-aur-hathigumpha khusrau-khan
      kittur-rani-chennamma krishnadevaraya kulottunga-chol kumaragupt-pratham kumarapala-hemchandra lalitaditya-muktapid
      maharaja-ranjit-singh maharaja-surajmal maharana-pratap maharani-jind-kaur maharani-tarabai mahendravarman-pallava
      mahmud-begada marthanda-varma-travancore menander-aur-milindpanh mihir-bhoj-pratihar muhammad-bin-tughlaq
      muhammad-shah-rangila mularaja-chaulukya nagabhat-pratihar narsimhavarman-mamalla nizam-ul-mulk nurjahan pazhassi-raja
      prithviraj-chauhan pulakeshin-dwitiya-chalukya qutbuddin-aibak raja-bhoj-parmar rajaraja-chol rajaram-aur-jinji
      rajendra-chola-ke-abhiyan rana-amar-singh-sandhi-1615 rana-kumbha rana-sanga rani-abbakka rani-avantibai
      rani-chennabhairadevi rani-didda rani-durgavati rani-karnavati rani-lakshmibai rani-velu-nachiyar rao-bika-bikaner rao-jodha
      razia-sultan rudra-singha-ahom rudradaman-junagadh-abhilekh rudrama-devi-kakatiya sambhaji-maharaj samrat-ashok
      samrat-harshavardhan samudragupt-prayag-prashasti sayajirao-gaekwad-3 shah-alam-dwitiya shahjahan shahu-maharaj-kolhapur
      shahu-pratham shashank-gaud-naresh shershah-suri shivaji-ka-rajyabhishek siddhraj-jaisingh sikandar-lodi-agra
      simhavishnu-pallava sukaphaa-aur-ahom-rajya tipu-sultan vakpati-munja vidyadhar-chandel vigrahraj-chauhan
      vishnuvardhan-hoysal yashodharman yashovarman-kannauj yashwantrao-holkar zainul-abidin-kashmir videh-aur-raja-janak
      vatsa-udayana-kaushambi padmavat-aur-rani-padmini harihar-bukka-vijaynagar-sthapana ramgupt-dhruvaswamini
    `.trim().split(/\s+/),
  },
  {
    id: 'senani', hi: 'सेनापति, मंत्री और राजपरिवार', en: 'Commanders, ministers and royal families',
    short: { hi: 'सेनापति-मंत्री', en: 'Commanders' },
    top: `
      birbal malik-ambar mumtaz-mahal raja-mansingh dara-shikoh jahanara-begum tanaji-sinhagad bajirao-pratham
      banda-singh-bahadur nana-phadnavis mahadji-shinde hari-singh-nalwa
    `.trim().split(/\s+/),
    slugs: `
      abdul-rahim-khankhana abul-fazl akali-phula-singh baba-deep-singh bairam-khan baji-prabhu-pavankhind bajirao-pratham
      balaji-vishwanath banda-singh-bahadur birbal dara-shikoh durgadas-rathore gulbadan-begum hari-singh-nalwa
      hemu-aur-panipat-doosri-ladai jahanara-begum jassa-singh-ahluwalia jijabai kanhoji-angre mahadji-shinde mahmud-gawan
      mai-bhago malharrao-holkar malik-ambar malik-kafur mastani mumtaz-mahal nana-phadnavis peshwa-madhavrao
      raghuji-bhonsle-nagpur raja-mansingh raja-todarmal saraighat-ka-yuddh sham-singh-attariwala shahaji-bhonsle tanaji-sinhagad
      vasai-ka-yuddh-chimaji-appa zebunnisa char-sahibzade sayyid-bandhu
    `.trim().split(/\s+/),
  },
  {
    id: 'sant', hi: 'संत, गुरु और दार्शनिक', en: 'Saints, gurus and philosophers',
    short: { hi: 'संत-गुरु', en: 'Saints' },
    top: `
      adi-shankaracharya ramanujacharya basavanna-aur-anubhav-mantap nizamuddin-auliya sant-gyaneshwar sant-kabir sant-ravidas
      meerabai tulsidas-aur-ramcharitmanas guru-gobind-singh sant-tukaram vivekanand-chicago-bhashan
    `.trim().split(/\s+/),
    slugs: `
      adi-shankaracharya akka-mahadevi andal annamacharya atish-dipankar baba-farid bakhtiyar-kaki basavanna-aur-anubhav-mantap
      bodhidharma bulleh-shah chaitanya-mahaprabhu dadu-dayal gautam-buddh gesudaraz guru-amardas-aur-guru-ramdas guru-angad-dev
      guru-arjan-dev guru-ghasidas guru-gobind-singh guru-har-rai-aur-guru-harkrishan guru-hargobind guru-nanak-dev
      guru-tegh-bahadur kanakadasa lal-ded lalon-fakir madhvacharya mahavir-swami mahendra-aur-sanghamitra meerabai
      moinuddin-chishti narayan-guru narsinh-mehta nimbarkacharya nizamuddin-auliya nund-rishi parshvanath purandaradasa
      ramakrishna-mission ramanand ramanujacharya salim-chishti samarth-ramdas sant-chokhamela sant-eknath sant-gyaneshwar
      sant-janabai sant-kabir sant-namdev sant-pipa sant-ravidas sant-tukaram shrimant-shankardev surdas
      tulsidas-aur-ramcharitmanas vaishali-amrapali vallabhacharya vivekanand-chicago-bhashan aurobindo-ghosh alvar-aur-nayanar
    `.trim().split(/\s+/),
  },
  {
    id: 'vidwan', hi: 'विद्वान और वैज्ञानिक', en: 'Scholars and scientists',
    short: { hi: 'वैज्ञानिक', en: 'Scholars' },
    top: `
      kautilya-arthashastra jagdish-chandra-bose anandibai-joshi srinivasa-ramanujan satyendra-nath-bose
      cv-raman-aur-raman-prabhav homi-bhabha-aur-parmanu-urja vikram-sarabhai apj-abdul-kalam amartya-sen kalpana-chawla
      salim-ali
    `.trim().split(/\s+/),
    slugs: `
      abdul-qadir-badauni abhinavgupt-kashmir-shaiv amarsingh-amarkosh amartya-sen anandibai-joshi anna-mani apj-abdul-kalam
      aryabhatt-aur-ganit banabhatt-aur-harshacharit bhartrihari bhaskara-pratham bhaskaracharya-lilavati brahmagupt-aur-shunya
      charak-aur-sushrut cv-raman-aur-raman-prabhav dignaga-dharmakirti hargobind-khorana homi-bhabha-aur-parmanu-urja
      jagdish-chandra-bose janaki-ammal jivaka-komarabhacca kadambini-ganguly kalhan-rajatarangini kalpana-chawla
      kautilya-arthashastra kumarajiva madhav-aur-kerala-ganit meghnad-saha minhaj-siraj-tabaqat ms-swaminathan
      nagarjun-aur-shunyavad panini-aur-ashtadhyayi patanjali-aur-yogsutra prafulla-chandra-ray prasanta-mahalanobis
      rakesh-sharma-1984 s-chandrasekhar salim-ali satish-dhawan satyendra-nath-bose shakuntala-devi shubhanshu-shukla-axiom-4
      srinivasa-ramanujan varahamihir-aur-brihatsamhita vasubandhu-asanga vikram-sarabhai visvesvaraya yajnavalkya ziauddin-barani
      vaidik-naariyan-gargi-maitreyi pingal-chhandshastra
    `.trim().split(/\s+/),
  },
  {
    id: 'kala', hi: 'कवि, लेखक और कलाकार', en: 'Poets, writers and artists',
    short: { hi: 'कवि-कलाकार', en: 'Artists' },
    top: `
      tansen vidyapati bhartendu-harishchandra bankim-aur-vande-mataram rabindranath-tagore premchand subramania-bharati
      bismillah-khan ms-subbulakshmi satyajit-ray lata-mangeshkar raj-kapoor
    `.trim().split(/\s+/),
    slugs: `
      abanindranath-tagore amir-khusrau amrita-sher-gil ashvaghosh avvaiyar bankim-aur-vande-mataram bhartendu-harishchandra
      bhimsen-joshi bismillah-khan dadasaheb-phalke jayadev-gitagovind kalidas-aur-sanskrit-sahitya kamba-ramayanam lata-mangeshkar
      ms-subbulakshmi premchand rabindranath-tagore raj-kapoor raja-ravi-varma raskhan ravi-shankar-sitar rk-laxman
      rukmini-devi-arundale sarvajna satyajit-ray subramania-bharati tansen vemana vidyapati tirukkural karnatak-sangeet-trimurti
      bhas-ke-natak mricchakatika-shudrak
    `.trim().split(/\s+/),
  },
  {
    id: 'krantikari', hi: 'क्रांतिकारी और विद्रोही', en: 'Revolutionaries and rebels',
    short: { hi: 'क्रांतिकारी', en: 'Revolutionaries' },
    top: `
      mangal-pandey tatya-tope jhalkari-bai birsa-munda-ulgulan bhikaiji-cama khudiram-bose ram-prasad-bismil ashfaqulla-khan
      bhagat-singh-aur-kranti subhas-chandra-bose udham-singh rani-gaidinliu
    `.trim().split(/\s+/),
    slugs: `
      alluri-sitarama-raju ashfaqulla-khan azimullah-khan bagha-jatin begum-hazrat-mahal bhagat-singh-aur-kranti bhikaiji-cama
      bina-das birsa-munda-ulgulan chandrashekhar-azad chapekar-bandhu durga-bhabhi gomdhar-konwar hemu-kalani
      india-house-shyamji-krishna-varma jatin-das jhalkari-bai kanaklata-barua kartar-singh-sarabha khudiram-bose kunwar-singh
      madanlal-dhingra mangal-pandey mangarh-hatyakand-govind-guru maniram-dewan matangini-hazra maulvi-ahmadullah-shah nana-saheb
      pritilata-waddedar ram-prasad-bismil rani-gaidinliu rao-tularam rashbehari-bose sachindra-nath-sanyal subhas-chandra-bose
      tantya-bhil tatya-tope tilka-manjhi u-tirot-sing-khasi-vidroh uda-devi udham-singh umaji-naik usha-mehta-congress-radio
      vasudev-balwant-phadke veer-narayan-singh veerapandiya-kattabomman velu-thampi-dalawa vinayak-damodar-savarkar
      wahabi-andolan-titu-mir rani-jhansi-regiment
    `.trim().split(/\s+/),
  },
  {
    id: 'sudharak', hi: 'समाज सुधारक', en: 'Social reformers',
    short: { hi: 'सुधारक', en: 'Reformers' },
    top: `
      bharatiya-punarjagaran vidyasagar-aur-vidhwa-punarvivah jyotiba-phule savitribai-phule sir-syed-aur-aligarh
      pandita-ramabai jamsetji-tata theosophical-society-annie-besant bhagini-nivedita begum-rokeya bhimrao-ambedkar
      vinoba-bhave
    `.trim().split(/\s+/),
    slugs: `
      arya-samaj-sthapana ayyankali bal-shastri-jambhekar begum-rokeya bharatiya-punarjagaran bhagini-nivedita bhimrao-ambedkar
      dakshayani-velayudhan iyothee-thass jamsetji-tata jyotiba-phule kamaladevi-chattopadhyay kandukuri-veeresalingam
      keshab-chandra-sen lokhitwadi madan-mohan-malviya-bhu pandita-ramabai periyar-atmasamman-andolan prarthana-samaj-ranade
      savitribai-phule sir-syed-aur-aligarh tarabai-shinde theosophical-society-annie-besant vidyasagar-aur-vidhwa-punarvivah
      vinoba-bhave young-bengal rukhmabai-mukadma
    `.trim().split(/\s+/),
  },
  {
    id: 'neta', hi: 'आंदोलन और राष्ट्र के नेता', en: 'Leaders of the movement and the nation',
    short: { hi: 'नेता', en: 'Leaders' },
    top: `
      dadabhai-naoroji lokmanya-tilak lala-lajpat-rai mahatma-gandhi sardar-patel sarojini-naidu rajendra-prasad maulana-azad
      jawaharlal-nehru lal-bahadur-shastri indira-gandhi atal-bihari-vajpayee
    `.trim().split(/\s+/),
    slugs: `
      acharya-kriplani aruna-asaf-ali atal-bihari-vajpayee bipin-chandra-pal chittaranjan-das dadabhai-naoroji
      gopal-krishna-gokhale govind-ballabh-pant indira-gandhi jagjivan-ram jawaharlal-nehru jayaprakash-narayan kasturba-gandhi
      khan-abdul-ghaffar-khan lal-bahadur-shastri lala-lajpat-rai lokmanya-tilak mahatma-gandhi manmohan-singh maulana-azad
      morarji-desai motilal-nehru muhammad-ali-jinnah potti-sriramulu-andhra pv-narasimha-rao rajaji rajendra-prasad rajiv-gandhi
      rajkumari-amrit-kaur ram-manohar-lohia sardar-patel sarojini-naidu sucheta-kriplani surendranath-banerjee
      syama-prasad-mukherjee vijaya-lakshmi-pandit vithalbhai-patel vo-chidambaram-pillai vp-singh
    `.trim().split(/\s+/),
  },
  {
    id: 'khel', hi: 'खिलाड़ी', en: 'Sportspeople',
    short: { hi: 'खिलाड़ी', en: 'Sport' },
    top: [],
    slugs: `
      abhinav-bindra-beijing-2008 d-gukesh-2024 dhyan-chand-aur-olympic-hockey gama-pehalwan kd-jadhav mary-kom milkha-singh
      neeraj-chopra-tokyo-2021 pt-usha pv-sindhu sachin-tendulkar sunil-gavaskar viswanathan-anand
    `.trim().split(/\s+/),
  },
  {
    id: 'bahar', hi: 'बाहर से आए लोग', en: 'People who came from abroad',
    short: { hi: 'बाहर से आए', en: 'From abroad' },
    top: `
      sikandar-aur-porus xuanzang-ki-bharat-yatra al-biruni-aur-kitab-ul-hind marco-polo-ki-bharat-yatra ibn-battuta-ki-yatra
      timur-ka-akraman vasco-da-gama-ka-aagman jahangir-aur-thomas-roe nadir-shah-ka-akraman warren-hastings-mahabhiyog
      macaulay-aur-angrezi-shiksha brahmi-lipi-prinsep
    `.trim().split(/\s+/),
    slugs: `
      sikandar-aur-porus megasthenes-aur-indica fahien-ki-bharat-yatra xuanzang-ki-bharat-yatra al-biruni-aur-kitab-ul-hind
      mahmud-ghazni-aur-somnath muhammad-ghori bakhtiyar-khilji-aur-nalanda marco-polo-ki-bharat-yatra ibn-battuta-ki-yatra
      timur-ka-akraman vasco-da-gama-ka-aagman jahangir-aur-thomas-roe francois-bernier-yatra kalkatta-sthapana-job-charnock
      nadir-shah-ka-akraman ahmadshah-abdali-ke-akraman warren-hastings-mahabhiyog thagi-daman-sleeman macaulay-aur-angrezi-shiksha
      brahmi-lipi-prinsep lord-ripon-sthaniya-swashasan
    `.trim().split(/\s+/),
  },
];

/** names that cannot be read from the article's title or its `kaun` list */
const NAMES: Record<string, { hi: string; en: string }> = {
  'babur-aur-baburnama': { hi: 'बाबर', en: 'Babur' },
  'dharmapal-pal': { hi: 'धर्मपाल', en: 'Dharmapala' },
  'nagabhat-pratihar': { hi: 'नागभट प्रथम और द्वितीय', en: 'Nagabhata I and II' },
  'padmavat-aur-rani-padmini': { hi: 'रानी पद्मिनी', en: 'Rani Padmini' },
  'harihar-bukka-vijaynagar-sthapana': { hi: 'हरिहर और बुक्क', en: 'Harihara and Bukka' },
  'ramgupt-dhruvaswamini': { hi: 'रामगुप्त और ध्रुवदेवी', en: 'Ramagupta and Dhruvadevi' },
  'guru-amardas-aur-guru-ramdas': { hi: 'गुरु अमर दास और गुरु राम दास', en: 'Guru Amar Das and Guru Ram Das' },
  'guru-har-rai-aur-guru-harkrishan': { hi: 'गुरु हर राय और गुरु हरकृष्ण', en: 'Guru Har Rai and Guru Har Krishan' },
  'mahendra-aur-sanghamitra': { hi: 'महेंद्र और संघमित्रा', en: 'Mahinda and Sanghamitta' },
  'alvar-aur-nayanar': { hi: 'आलवार और नायनार', en: 'The Alvars and Nayanars' },
  'charak-aur-sushrut': { hi: 'चरक और सुश्रुत', en: 'Charaka and Sushruta' },
  'dignaga-dharmakirti': { hi: 'दिङ्नाग और धर्मकीर्ति', en: 'Dignaga and Dharmakirti' },
  'vasubandhu-asanga': { hi: 'असंग और वसुबंधु', en: 'Asanga and Vasubandhu' },
  'vaidik-naariyan-gargi-maitreyi': { hi: 'गार्गी और मैत्रेयी', en: 'Gargi and Maitreyi' },
  'tirukkural': { hi: 'तिरुवल्लुवर', en: 'Thiruvalluvar' },
  'karnatak-sangeet-trimurti': { hi: 'त्यागराज, दीक्षितर और श्यामा शास्त्री', en: 'Tyagaraja, Dikshitar and Syama Sastri' },
  'periyar-atmasamman-andolan': { hi: 'पेरियार', en: 'Periyar' },
  'prarthana-samaj-ranade': { hi: 'महादेव गोविंद रानडे', en: 'Mahadev Govind Ranade' },
  'theosophical-society-annie-besant': { hi: 'एनी बेसेंट', en: 'Annie Besant' },
  'chapekar-bandhu': { hi: 'चापेकर बंधु', en: 'The Chapekar brothers' },
  'wahabi-andolan-titu-mir': { hi: 'तीतू मीर', en: 'Titu Mir' },
  'jahangir-aur-thomas-roe': { hi: 'सर टॉमस रो', en: 'Sir Thomas Roe' },
};

/**
 * The person's name, from an article's title: "Akbar — Life, Reign and Policies" is Akbar. A title that names more than
 * the person ("Hyder Ali and the Rise of Mysore") falls back to the first name in `kaun`.
 */
export function personName(slug: string, data: { title: string; kaun?: string[] }, lang: Lang): string {
  if (NAMES[slug]) return NAMES[slug][lang];
  const head = data.title.split(/\s+[—–]\s+|:\s/)[0];
  const mixed = lang === 'en' ? /,| and | of |^The |['’]s /.test(head) : /,| (और|का|की|के) /.test(head);
  return (mixed && data.kaun?.[0] ? data.kaun[0] : head).replace(/\s*\([^)]*\)/g, '');
}

/** "1556–1605 ई.": the years of a reign or life, written once with the era name. A lone year keeps its label ("जन्म 1973 ई.") when that is short. */
export function yearSpan(k: { start: number; end?: number; circa?: boolean; label?: string }, lang: Lang): string {
  if (k.end === undefined && k.label && k.label.length <= 22) return k.label;
  const one = (y: number) => formatYear(y, lang);
  const same = k.end !== undefined && k.end < 0 === k.start < 0;
  const s = k.end === undefined || k.end === k.start ? one(k.start) : same ? `${Math.abs(k.start)}–${one(k.end)}` : `${one(k.start)} – ${one(k.end)}`;
  return k.circa ? (lang === 'en' ? `c. ${s}` : `लगभग ${s}`) : s;
}
