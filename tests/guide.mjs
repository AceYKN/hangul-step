// Run from the project root: node tests/guide.mjs. No browser or network needed.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const source=['course','guide','engine','stage-zero'].map(file=>readFileSync('src/'+file+'.js','utf8')).join('\n')
const {course,guides,parts,letters,studyMaps,typingModels,readingEdges,stageListening,stageDictation,timedPractice,stageKeyboard}=runInNewContext(source+'\n;({course,guides,parts,letters,studyMaps,typingModels,readingEdges,stageListening,stageDictation,timedPractice,stageKeyboard})')
const ids='block horizontal n-start m-start eo eu yu yo n-end m-end ng-end polite-yes copula-open copula-closed link-m wa hold-ng negative what dialogue ya g-start b-start yeo d-start j-start s-start ch-start r-between l-end counter-request k-aspirated p-aspirated t-aspirated h-start ae-pear wi-kiwi we-wafer oe-melon yae-story wae-pig ui-chair ui-owner kk-rabbit tt-berry pp-bread ss-rice jj-stew ch-cheese j-eraser k-end p-end rice-cake t-end d-name s-as-t comb debt light field kh-name front outside ss-drill h-name subject-i subject-ga si-link link-trio watch object-reul object-eul field-object field-subject below field-below letter-name-link palatalization-jeoleum-ext stem-ending-intro h-aspiration h-elision h-before-s-n double-coda-left-1 double-coda-link double-coda-left-2 double-coda-right double-coda-h double-coda-summary tensify-stops tensify-stem-nm tensify-sino-l tensify-adnominal-clinic nasalize-basic nasalize-r nasalize-double liquidize-lr liquidize-exceptions n-insertion saisiot-sound saisiot-spelling ui-four-ways modern-spoken-vowels spacing-fundamentals spacing-punctuation initial-sound-law vowel-contraction-preview orthography-sound-gap blind-listen-triads blind-listen-vowels blind-listen-codas-changes intonation-dictation ime-layout-basics ime-shift-and-diphthongs ime-double-codas-backspace ime-sentence-speed stage0-capstone'.split(' ')
const finales={'ㄴ':'n-end','ㅁ':'m-end','ㅇ':'ng-end','ㄹ':'l-end','ㄱ':'k-end','ㅂ':'p-end','ㄷ':'t-end','ㅅ':'s-as-t','ㅈ':'debt','ㅊ':'light','ㅌ':'field','ㅋ':'kh-name','ㅍ':'front','ㄲ':'outside','ㅆ':'ss-drill',
 'ㅄ':'double-coda-left-1','ㄵ':'double-coda-left-1','ㄳ':'double-coda-left-1',
 'ㄼ':'double-coda-left-2','ㄽ':'double-coda-left-2','ㄾ':'double-coda-left-2',
 'ㄺ':'double-coda-right','ㄻ':'double-coda-right','ㄿ':'double-coda-right',
 'ㄶ':'double-coda-h','ㅀ':'double-coda-h'}
const beforeI={'ㄴ':'copula-closed','ㅁ':'link-m','ㅇ':'link-m','ㄹ':'l-end','ㅅ':'si-link','ㅈ':'link-trio','ㅊ':'link-trio'}
const words=text=>text.normalize('NFC').match(/[가-힣]+/gu)||[]
const keys=text=>text.normalize('NFC').replace(/[.,?\s]/g,'')
// Keep Object.values order without allocating a temporary array for
// every string at each level of a nested diagram, explanation or hint.
function strings(value){
 const out=[]
 function visit(node){
  if(typeof node==='string')out.push(node)
  else if(node&&typeof node==='object')for(const item of Object.values(node))visit(item)
 }
 visit(value)
 return out
}

// Keep contextual spellings and their pronunciation cues separate. Entries are
// whole Korean words or phrases, not permission to join arbitrary neighbours.
const contexts={
 'letter-name-link':['디귿','지읒','치읓','키읔','티읕','피읖','히읗'].flatMap(name=>['이','을','에'].map(p=>name+p)),
 'palatalization-jeoleum-ext':['굳이','같이','굳히다','닫히다','꽃이','꽃을','꽃 위','꽃 아래','겉옷','맛있다','멋있다','있다','읻따','마싣따','머싣따'],
 'stem-ending-intro':['놓다'],
 'h-aspiration':['좋다','좋고','좋지','놓고','놓지','축하'],
 'h-elision':['놓아','놓아요','좋아요','넣어','넣어요'],
 'h-before-s-n':['닿소','놓소','좋소','놓는','좋네','놓네','닿네'],
 'double-coda-left-1':['앉다','없다','업따'],
 'double-coda-link':['값이','값을','넋이','넋을','앉아요','없어요','갑씨','갑쓸','넉씨','넉쓸','업써요','우산이'],
 'double-coda-left-2':['넓다','여덟이','짧다','외곬이','핥다','핥아','밟다','밟아','밟아요','넓죽하다','넓적하다','넓둥글다','넓어요','짧아요','밥따','넙쭈카다','넙쩌카다','넙뚱','넙뚱글다'],
 'double-coda-right':['닭이','닭을','읽다','읽어요','읽고','읽게','맑다','맑고','맑아요','닭고기','삶이','젊다','굶다','읊다','읊어','익따','막따','닥꼬기','읍따'],
 'double-coda-h':['많다','않다','많지','싫다','잃다','많고','싫지','많아요','싫어요','많소','싫네','많네','뚫는'],
 'double-coda-summary':['닭 앞','닭 앞에','앞에','값없다','가법따'],
 'tensify-stops':['국밥','국빱','학교','학꾜','식당','식땅','학생','학쌩','옷 가게','옫까게','값지다','갑찌다','국물','책상','책쌍','국수','국쑤','접시','접씨','약속','약쏙','택배','택빼','식사','식싸'],
 'tensify-stem-nm':['젊고','굶기다','넓게','앉고','넓고','핥고','여덟도'],
 'tensify-adnominal-clinic':['먹다','먹따','먹을','먹을게요','먹을수록'],
 'nasalize-basic':['국물','먹는','닫는','꽃만','꽃이','밥물','없는','작년','한국말','학년','앞문','옛날','국밥','잡는','꽃망울','꼰망울','국빱'],
 'nasalize-double':['독립','협력','백로','법률','국립','합리','막론','섭리','격려','속력','독닙','협녁'],
 'liquidize-lr':['싫네','놀이','물놀이'],
 'liquidize-exceptions':['동원령'],
 'n-insertion':['꽃잎','한여름','꽃이','서울역','식용','연예인','고양이','금융','색연필','솜이불','금요일','물약','식용유','목요일'],
 'saisiot-sound':['나뭇가지','나묻까지','촏뿔','콧날','깻잎','옷이','나뭇잎','빗물','촛불','아랫니','꽃잎','냇물','찻잎'],
 'saisiot-spelling':['숫자','나뭇가지','횟수','횓쑤','휃쑤','곳간','곧깐','셋방','찻간','툇간','윋빵','최댓값','윗방'],
 'ui-four-ways':['희망의'],
 'modern-spoken-vowels':['먹고','먹꼬','먹꾸'],
 'spacing-fundamentals':['빵이','쌀을','고양이가 나비를 봐요','고양이가나비를봐요','빵이 커요','빵이커요','먹을 것','고양이가 쌀을 봐요','고양이가구두를봐요','고양이의모자','고양이가 구두를 봐요','고양이의 모자','고양이','고양이가'],
 'spacing-punctuation':[],
 'initial-sound-law':['두음 법칙','법칙','역사','역싸','이력서','력써'],
 'vowel-contraction-preview':['먹다','먹따','먹어요'],
 'orthography-sound-gap':['같이','꽃이','꽃 위','디귿이','닭고기','닥꼬기','없어요','놓고','놓는','좋아요','국물','서울역','꽃잎','콧날'],
 'blind-listen-triads':[],
 'blind-listen-vowels':[],
 'blind-listen-codas-changes':['문이','국밥','국빱','국물','같이','없어요','좋아요'],
 'intonation-dictation':['물이에요','왕이 와요','달을 봐요','풀이 커요','달이 커요','풀이에요','뿔이 커요','차가 좋아요','좋아요','굴을 봐요','글을 봐요','굴을','글을','왕이','달을'],
 'ime-layout-basics':[],
 'ime-shift-and-diphthongs':['참외'],
 'ime-double-codas-backspace':['문이','옷이','닭이','없어요','좋아요','옷이 없어요','닭이 좋아요','문이 없어요','옷이 좋아요','닭이 없어요','문이 좋아요'],
 'ime-sentence-speed':['바지가 많아요','토끼의 바지가 많아요','돼지가 빵을 봐요','많아요','없어요','아이의 모자가 없어요'],
 'stage0-capstone':['꽃이 커요','꽃이','닭이','밭 아래','놓고','국밥','국빱','국물','독립','꽃잎','콧날','아이가 쌀을 봐요','고양이가 바지를 봐요','고양이','빵이 의자 아래예요']
}
const cues={
 'letter-name-link':'디그시 지으시 치으시 키으기 티으시 피으비 히으시 디그슬 디그세 키으글 피으블 키으게 피으베 어키 어기',
 'palatalization-jeoleum-ext':'가치 구지 구치다 다치다 꼬치 꼬츨 꼬뒤 꼬다래 거돋 어간 읻따 마 머 따 마싣따 머싣따 치',
 'stem-ending-intro':'노타',
 'h-aspiration':'노코 노치 조타 추카 조코 조치',
 'h-elision':'조아요 노아 너어요 노아요',
 'h-before-s-n':'논는 존네 노쏘 다쏘 단네 조쏘 논네',
 'double-coda-left-1':'갑 업따 안따 넉',
 'double-coda-link':'갑씨 넉씨 넉쓸 갑쓸 안자요 업써요',
 'double-coda-left-2':'널따 여덜 여덜비 짤따 외골 외골씨 할따 할타 밥따 발바 발바요 넙쭈카다 넙쩌카다 넙뚱 넙뚱글다 널버요 짤바요',
 'double-coda-right':'닥 달기 달글 익따 일거요 일꼬 일께 막따 말꼬 말가요 닥꼬기 삼 살미 점따 굼따 읍따 을퍼',
 'double-coda-h':'만타 안타 만치 실타 일타 만코 실치 마나요 시러요 만쏘 만네 실레 뚤른',
 'double-coda-summary':'다가페 압 아페 다갑 가법따'
}
// Exact lexical scope, including fragments used while taking words apart.
const newForms={
 'letter-name-link':'디귿 이 을 에 지읒 치읓 티읕 히읗 키읔 피읖 봐요 빛이 엌 빛 커요',
 'palatalization-jeoleum-ext':'같 굳 히 다 잔디 꽃 위 아래 겉 옷 안 맛 멋',
 'stem-ending-intro':'놓 다 보다 보 아요 봐 요 크다 크 어요',
 'h-aspiration':'고 지',
 'h-elision':'아 어 좋 넣 옷이 놔 놔요 빵 빵이 토스트 토스트를 딸기 딸기를 를',
 'h-before-s-n':'는 토끼 네 소 닿',
 'double-coda-left-1':'값 밥 넋',
 'double-coda-link':'우유가 가 고양이가 아이가 커피가 토끼가',
 'double-coda-left-2':'여덟 외곬 바지가 밭이 의자가',
 'double-coda-right':'닭 게 삶 물이',
 'double-coda-h':'뚫 딸기가',
 'double-coda-summary':'앞 의자 나무'
}
const hStems={'놓':'stem-ending-intro','좋':'h-aspiration','넣':'h-elision','닿':'h-before-s-n'}
const scoped=(table,known)=>new Set(Object.entries(table).flatMap(([id,values])=>
  known.has(id)?(typeof values==='string'?values.split(' '):values):[]))

// Unit 26 distinguishes complete, space-sensitive spellings from bracketed
// sounds. Some controls, e.g. the noun 신고, have the same spelling and
// reading. This does not license the pronunciation of the verb as a spelling.
const tensifyTokens={
 'tensify-stops':[
  '국밥|국|밥|학교|학|교|식당|식|당|학생|생|옷 가게|옷|가게|값지다|값|다|읽고|국물|빵|책상|국수|접시|약속|택배|식사',
  '국빱|ㅃ|학꾜|ㄱ|식땅|학쌩|옫|가ː게|ㄷ|옫까게|ㅂ|ㅉ|갑찌다|ㄲ|ㄸ|ㅆ|ㄹ|책쌍|국쑤|접씨|약쏙|택빼|식싸'
 ],
 'tensify-stem-nm':[
  '신다|신|다|고|신고|신도|도|산|산도|안다|앉다|감다|젊다|젊고|안기다|기|감기다|굶기다|넓게|넓다|게|핥다|알다|여덟|안|앉고|감고|안고|넓고|핥고|여덟도',
  '신ː따|신ː꼬|ㄲ|신도|산도|신고|안ː따|안따|ㄴ|감ː따|ㅁ|점ː꼬|ㄸ|ㅆ|ㅉ|안기다|감기다|굼기다|ㄹ|널께|할따|알ː다|점ː따'
 ],
 'tensify-sino-l':[
  '결심|결|심|갈등|발전|활동|일시|결근|일기|일반|발표|표|길다|다|절절하다|하다|절|갈증|결석|물질|일지|결단|결정',
  '결씸|갈뜽|발쩐|활똥|일씨|ㄸ|ㅆ|ㅉ|결근|일기|일반|발표|길ː다|절절하다|갈쯩|결썩|물찔|일찌|결딴|결쩡'
 ],
 'tensify-adnominal-clinic':[
  '갈 곳|곳|갈|가다|다|가|의|먹다|먹|을|먹을|먹을 것|것|만들다|만들|만들 것|으|할 수|하다|하|할|수|있다|할 수 있다|도리|바|적|할게요|게|요|할수록|수록|록|게요|을게요|을수록|갈게요|할 것|먹을 곳|먹을게요|만들게요|먹을수록|할 도리|할 바|할 적|국밥|젊고|넓게|결심',
  '곧|갈|ㄷ|갈꼳|먹따|머글|걷|머글껃|만들껃|할쑤|수|ㄲ|ㄸ|ㅃ|ㅆ|ㅉ|할께요|할쑤록|할또리|할빠|할쩍'
 ]
}
for(const [id,pair] of Object.entries(tensifyTokens))tensifyTokens[id]=pair.map(row=>new Set(row.split('|')))

// Unit 27: orthographic chunks and sound cues are deliberately distinct.
// A correct cue is not a licence to put that spelling in a word or an answer.
const contactTokens={
 'nasalize-basic':[
  '국물|국|물|먹는|먹|는|닫는|닫|꽃만|꽃|만|이|꽃이|밥물|없는|없|비음화|우유|니다|우유예요|감기|작년|년|몸|한국말|학년|앞문|옛날|국밥|잡는|꽃망울',
  '궁물|ㅇ|ㅁ|멍는|ㄱ|단는|ㄷ|꼰만|꼬치|밤물|ㅂ|엄ː는|ㄴ|ㄹ|니다|감ː기|장년|항년|한궁말|암문|인몸|옌ː날|꼰망울|잠는|국빱|국'
 ],
 'nasalize-r':[
  '종로|종|로|심리|정류장|대통령|통|령|담력|얼마|열매|강릉|항로|음력|장례|종류|침략',
  '종노|ㄴ|심니|뉴|정뉴장|대ː통녕|담ː녁|얼마|열매|강능|항노|음녁|종ː뉴|장ː녜|침ː냑'
 ],
 'nasalize-double':[
  '독립|협력|력|백로|법률|음료수|국립|합리|막론|섭리|격려|속력',
  '동닙|ㅇ|ㄴ|독닙|협녁|혐녁|뱅노|범뉼|ㅁ|음ː뇨수|궁닙|송녁|경녀|함니|섬니|망논'
 ],
 'liquidize-lr':[
  '신라|연락|편리|천리|설날|칼날|실내|유음화|일 년|일|년|싫네|놀이|달|별|님|나라|물놀이|원리|달님|분리|진리|별나라|심리',
  '실라|열락|ㄹ|펼리|철리|설ː랄|칼랄|실래|일련|실레|노리|물로리|월리|불리|질리|달림|별라라|심니'
 ],
 'liquidize-exceptions':[
  '생산량|생산|량|산|연락|의견란|의견|란|원|이|료|결단력|결단|력|횡단로|횡단|로|상견례|상견|례|령|론|류|동원령|이원론|구근류|정신력|생산력|판단력|종로',
  '생산냥|ㄴ|열락|의ː견|ㅏ|이붠|이붠뇨|결딴|결딴녁|횡단노|상견녜|동ː원녕|이ː원논|구근뉴|정신녁|생산녁|판단녁'
 ]
}
for(const [id,pair] of Object.entries(contactTokens))contactTokens[id]=pair.map(row=>new Set(row.split('|')))

// Unit 28: terms and the sounds used in derivation are separate allowlists.
// The last lesson distinguishes reading models from observations of everyday speech.
const bridgeTokens={
 'n-insertion':[
  '꽃잎|꽃|잎|한여름|여름|한|이|야|여|요|유|꽃이|서울역|서울|역|약|물|이불|솜|연필|색|식용|요일|금|목|연예인|고양이|금융|색연필|솜이불|금요일|물약|식용유|목요일',
  '꼰닙|ㄴ|한녀름|닙|ㄷ|꼬치|ㄹ|서울력|물략|솜ː니불|생년필|시굥|시굥뉴|그묘일|모교일|여ː녜인|고양이|금늉|그뮹|니|냐|녀|뇨|뉴|녁'
 ],
 'saisiot-sound':[
  '나뭇가지|나무|가지|사이시옷|초|불|콧날|코|날|비|내|아래|이|니|깻잎|깨|잎|베개|옷|옷이|나뭇잎|빗물|촛불|아랫니|꽃잎|냇물|찻잎',
  '나무까지|ㄷ|나묻까지|초뿔|촏뿔|ㄴ|콘날|빈물|낸ː물|아랜니|깬닙|나문닙|찬닙|베갠닏|오시|ㄲ|ㄸ|ㅃ|ㅆ|ㅉ'
 ],
 'saisiot-spelling':[
  '숫자|나무|가지|수|자|나뭇가지|인사|말|횟수|곳간|셋방|찻간|툇간|개|점|가|최대|값|위|방|최댓값|개수|초점|인사말|윗방|대가',
  '수ː짜|숟ː짜|개ː쑤|회쑤|훼쑤|횓쑤|휃쑤|고깐|곧깐|세ː빵|섿ː빵|초쩜|대ː까|최ː대깝|위빵|윋빵'
 ],
 'ui-four-ways':[
  '의|의사|희망|무늬|가|주의|나의 집|나|집|우리|서울|돼지의 의자|민주주의|의의|민주주의의 의의|구두|모자|빛|의사의 의자|나의 모자|무늬가 커요|우리의 희망|의사의 구두|희망의 빛',
  '의사|ㅣ|히망|무니|주ː의|주ː이|에|의|이|우리의|우리에|민주주의|민주주이|의ː의|의ː이'
 ],
 'modern-spoken-vowels':[
  '게|개|베개|배|외투|돼지|웨이퍼|눈|그리고|먹고|먹|고|나무가 커요|가|커요|를|봐요|이거|예요|게가 커요|개를 봐요|베개가 커요|이거 외투예요|돼지가 커요|웨이퍼를 봐요',
  '외ː투|웨ː투|ㅞ|눈ː|눈|그리고|그리구|먹꼬|먹꾸'
 ]
}
for(const [id,pair] of Object.entries(bridgeTokens))bridgeTokens[id]=pair.map(row=>new Set(row.split('|')))

// Unit 29: terms and the sounds used in derivation are separate allowlists.
// Strict orthography cannot be replaced by a phonetic transcription.
const orthoTokens={
 'spacing-fundamentals':[
  '띄어쓰기|나비|나비가|가|이|빵이|구두를|구두|를|쌀|을|쌀을|고양이가 나비를 봐요|고양이가나비를봐요|빵이 커요|빵이커요|나무 아래|나무아래|아래|문|아이의 모자|아이|의|의사|할 수|수|먹을 것|갈 때|때|아이가 구두를 봐요|고양이가 쌀을 봐요|의사의 우산|문 아래|고양이가구두를봐요|고양이의모자|구두아래|고양이가 구두를 봐요|고양이의 모자|구두 아래|우산|모자|고양이|봐요|의사가 나비를 봐요|아이의 우산|고양이가|나비를',
  'ㅣ|띠어쓰기|띠여쓰기|싸를|에|의|할쑤'
 ],
 'spacing-punctuation':[
  '김민수 씨|김|민수|김 민수씨|선생님|씨|이수미|이|수미|하나|나리|김하나|봐요|배예요|딸기|예요|딸기예요|의사예요|의자|이거|커피|우유|년|월|일|김하나 씨|이수미 선생님|의자예요|김민수|이하나 씨|이거 커피예요|김나리 씨|이거 우유예요',
  '씨|선생님'
 ],
 'initial-sound-law':[
  '여자|남녀|두음 법칙|녀|년|역사|력|역|사|이력|리|서|이력서|노동|로|동|근로|근|내일|래|일|미|미래|비율|비|율|렬|률|열|라디오|뉴스|녀자|로동|여|뇨|요|뉴|유|니|이|랴|야|려|례|예|료|류|라|나|내|뢰|뇌|루|누|르|느',
  '여자|남녀|역싸|이ː력|이ː력써|노동|글ː로|내일|미ː래|비ː율'
 ],
 'vowel-contraction-preview':[
  '봐요|보다|다|보|아요|어요|가다|가|가요|서다|서|서요|보아요|오다|와요|여기|주다|주|주어요|줘요|주세요|마시다|마시|마시어요|셔|마셔요|크다|크|커요|쓰다|써요|바쁘다|바빠요|먹다|먹|먹어요|아이|모자|우유|커피|를|여기 와요|커피를 줘요|우유를 마셔요|모자를 써요|아이가 가요|나비가 커요|오|바',
  '봐ː요|와요|줘ː요|먹따|머거요'
 ],
 'orthography-sound-gap':[
  '같이|꽃이|꽃 위|디귿이|닭고기|없어요|어요|놓고|놓는|좋아요|아요|국물|신라|서울역|꽃잎|콧날|한국|말|닭',
  '치|가치|꼬치|꼬뒤|디그시|닥|닥꼬기|업ː써요|노코|논는|조ː아요|궁물|실라|서울력|꼰닙|콘날|한ː국|한ː궁말|말ː'
 ]
}
for(const [id,pair] of Object.entries(orthoTokens))orthoTokens[id]=pair.map(row=>new Set(row.split('|')))

// Only these marked lines and the three hidden self-checks omit spaces.
const contrastExamples=[
 ['spacing-fundamentals',4,'고양이가나비를봐요','挤成一行'],
 ['spacing-fundamentals',5,'빵이커요','原纸写'],
 ['spacing-fundamentals',6,'나무아래','纸上只写'],
 ['spacing-punctuation',2,'김 민수씨','错排的'],
 ['spacing-fundamentals',0,'고양이가구두를봐요','挤掉了空格'],
 ['spacing-fundamentals',0,'고양이의모자','挤掉了空格'],
 ['spacing-fundamentals',0,'구두아래','挤掉了空格']
]
// Unit 30: terms and the sounds used in derivation are separate allowlists.
// Strict orthography cannot be replaced by a phonetic transcription.
const listenTokens={
 'blind-listen-triads':[
  '불|풀|뿔|달|탈|딸|기|키|끼|자다|차다|짜다|다|치다|지다|찌다|빼다|배다|패다|고기|바보',
  '탈ː|g|b'
 ],
 'blind-listen-vowels':[
  '벌|볼|어|오|검|곰|글|으|우|굴|둘|들|커피|코코아|구두|왕|와|워|원|줘요|오다|와요|주다|게|개',
  '벌ː|검ː|줘ː요'
 ],
 'blind-listen-codas-changes':[
  '문이|문|이|국밥|국|밥|국물|물|같이|같|가치|없어요|없|어|요|좋아요|좋|아요|빗|빚|빛',
  '무니|국빱|궁물|가치|업ː써요|조ː아요|빋'
 ],
 'intonation-dictation':[
  '물이에요|차예요|예요|뭐예요|물 주세요|왕이 와요|이|달을 봐요|을|풀이 커요|차가 커요|가|달이 커요|풀이에요|뿔이 커요|차가 좋아요|물|이에요|차|뭐|주세요|왕|와요|달|글|뿔|굴|풀|봐요|커요|좋아요|굴을 봐요|글을 봐요|왕이|달을',
  '무리에요|다를|푸리'
 ]
}
for(const [id,pair] of Object.entries(listenTokens))listenTokens[id]=pair.map(row=>new Set(row.split('|')))

// Unit 31: terms and the sounds used in derivation are separate allowlists.
// Strict orthography cannot be replaced by a phonetic transcription.
const typingTokens={
 'ime-layout-basics':[
  '배|가|차|치즈|커피|홍차',
  ''
 ],
 'ime-shift-and-diphthongs':[
  '토끼|찌개|딸기|쌀|얘기|돼지|참외|웨이퍼|의자',
  'ㅞ|의'
 ],
 'ime-double-codas-backspace':[
  '문이|문|이|옷이|닭|닭이|없어요|없|어요|좋아요|좋|아요|옷이 없어요|닭이 좋아요|문이 없어요|옷이 좋아요|옷|닭이 없어요|문이 좋아요',
  '무니|오시|닥|달기|업ː써요|조ː아요|달|기'
 ],
 'ime-sentence-speed':[
  '나무가 바지를 봐요|나무가|가|바지를|를|을|봐요|보|아|돼지의 바지|의|나무 아래|바지가 많아요|아이가 토끼를 봐요|우산 아래를 봐요|토끼의 바지가 많아요|돼지가 빵을 봐요|토끼|의사|돼지|빵|우산|아이|모자|많아요|바지|아래|없어요|의사가 토끼를 봐요|아이의 모자가 없어요',
  '의|에|마ː나요'
 ],
 'stage0-capstone':[
  '꽃이 커요|꽃이|닭이|밭 아래|놓고|국밥|국물|독립|신라|꽃잎|콧날|의사|와요|아이가 쌀을 봐요|토끼가 나비를 봐요|나비가 와요|고양이가 바지를 봐요|나비|아래|의자|아이|빵|배|고양이|쌀|토끼|바지|예요|봐요|아이가 배를 봐요|빵이 의자 아래예요',
  '꼬치|달기|바다래|바치|노코|국빱|궁물|동닙|실라|꼰닙|콘날|의'
 ]
}
for(const [id,pair] of Object.entries(typingTokens))typingTokens[id]=pair.map(row=>new Set(row.split('|')))
// One mutation changes one string, but its spelling can expose a different
// lesson's answer. Always rebuild the full exposure set and prerequisite graph.
// Reuse only string-local results, never a whole lesson or a failed check.
const exposedWords=new Map(),checkedText=new Map()
function exposedIn(text){
 if(!exposedWords.has(text))exposedWords.set(text,words(keys(text)))
 return exposedWords.get(text)
}
function checkedIn(i,known,taught,allowed,l){
 // Rule tables are constant in this run. The closed-copula exception also
 // depends on whether the exact text occurs in that lesson's distractors.
 const scope=JSON.stringify([[...known],[...taught],[...allowed],l.checks[0].slice(3)])
 if(checkedText.get(i)?.scope!==scope)checkedText.set(i,{scope,passed:new Set()})
 return checkedText.get(i).passed
}
function validate(book,notes){
 assert.equal(notes.length,book.length,'One guide for every lesson')
 const previous=new Map(),responses=new Set(),prompts=new Set(),exposed=new Set()
 // A remedial task can first appear after a later lesson. Check all visible examples,
 // including distractors and the review queue; punctuation is not a typed skill.
 for(const [i,g] of notes.entries()){
  const visible=[book[i],studyMaps[g.id],g.check,g.explain,g.listen,g.glossary,g.hints,g.variants.map(v=>v[0])]
  for(const text of strings(visible))for(const word of exposedIn(text))exposed.add(word)
 }
 for(const [i,g] of notes.entries()){
  const l=book[i],where='Lesson '+(i+1)+' ('+g.id+')'
  const valid=(ok,rule)=>assert.ok(ok,where+': '+rule)
  valid(ids[i]===g.id&&l.lessonId===g.id&&l.word===g.word&&!previous.has(g.id),'stable id or headword')
  valid(Number.isInteger(l.edition)&&l.edition>0,'edition')
  valid(g.requires.length===new Set(g.requires).size,'duplicate prerequisite')
  // Strictly earlier is a topological order, so even a two-node cycle cannot pass.
  const known=new Set([g.id])
  for(const n of g.requires){
   valid(Number.isInteger(n)&&n>=1&&n<=i,'missing, circular or future prerequisite')
   for(const id of previous.get(notes[n-1].id))known.add(id)
  }
  valid(g.requires.map(n=>notes[n-1].id).join('|')===l.prerequisites.join('|'),'prerequisite ids')
  previous.set(g.id,known)
  valid(g.back.length===l.checks.length+1,'anchor count')
  for(const step of g.back)valid(Number.isInteger(step)&&step>0&&l.steps[step-1]?.[2]?.trim(),'missing teaching step')
  valid(g.check?.trim()&&g.explain?.trim()&&g.listen?.trim(),'self-check or demonstration')
  valid(g.glossary.length&&g.glossary.every(([word,meaning])=>words(word).length&&/[\u4e00-\u9fff]/u.test(meaning)),'glossary')
  valid(g.variants.length>=2&&g.hints.length===g.variants.length,'variant count')
  if(orthoTokens[g.id]){
   for(const [id,n,error,label] of contrastExamples)if(g.id===id){
    const body=n===0?g.check:l.steps[n-1][2]
    valid(body.includes(error)&&body.includes(label),'unmarked spacing demonstration')
    valid(strings([l,g,studyMaps[g.id]]).join(' ').split(error).length===2,'unlicensed spacing error')
   }
  }
  const taught=new Set([...known].map(id=>book[ids.indexOf(id)].add).join(''))
  const allowed=new Set(letters(i))
  const links=scoped(contexts,known)
  const cueWords=scoped(cues,known)
  const forms=scoped(newForms,known)
  // Single coda in an explicitly taught name or stem, never a generic ㅎ key.
  const taughtH=c=>c==='읗'?known.has('letter-name-link'):known.has(hStems[c])
  const licensed=(line,j)=>{
   const first=line.lastIndexOf(' ',j)+1
   return [...links].some(w=>j-first<w.length-1&&line.startsWith(w,first)&&
     (first+w.length===line.length||line[first+w.length]===' '))
  }
  // Includes options, answer keys, all feedback, hints, Japanese comparisons and glosses.
  const passed=checkedIn(i,known,taught,allowed,l)
  for(const text of strings([l,g,studyMaps[g.id]])){
   if(passed.has(text))continue
   const s=text.normalize('NFC')
   valid(!/[\u1100-\u11ff]/u.test(s),'standalone decomposed jamo')
   for(const c of s.match(/[가-힣ㄱ-ㅣ]/gu)||[]){
    const block=parts(c)
    for(const letter of block)valid(allowed.has(letter)&&taught.has(letter),'untaught letter '+letter+' in '+c)
    if(block.length===3){
      // The one letter name does not open a general-purpose ㅎ final.
      const nameOnly=g.id==='h-name'&&c==='읗'
      valid(nameOnly||taughtH(c)||known.has(finales[block[2]]),'untaught final in '+c)
     }
   }
   // Model only a pause after the three stops or its other taught spellings. A space is not
   // a pause: even a familiar request may require a new pronunciation.
   if(['k-end','p-end','rice-cake','t-end','d-name','s-as-t','comb','debt','light','field','kh-name','front','outside','ss-drill','h-name'].includes(g.id)){
    // The pronunciation cue must not become a second headword or a spelling key.
    if(s.includes('옫'))valid(g.id==='s-as-t'&&!s.replaceAll('[옫]','').includes('옫'),'unmarked sound cue in '+s)
    if(s.includes('빋'))valid(['comb','debt','light','ss-drill'].includes(g.id)&&!s.replaceAll('[빋]','').includes('빋'),'unmarked sound cue in '+s)
    if(s.includes('받'))valid(g.id==='field'&&!s.replaceAll('[받]','').includes('받'),'unmarked sound cue in '+s)
    if(s.includes('윽'))valid(g.id==='kh-name'&&!s.replaceAll('[키윽]','').includes('윽'),'unmarked sound cue in '+s)
    if(s.includes('읃'))valid(g.id==='h-name'&&!s.replaceAll('[히읃]','').includes('읃'),'unmarked sound cue in '+s)
    if(s.includes('박'))valid(g.id==='outside'&&!s.replaceAll('[박]','').includes('박'),'unmarked sound cue in '+s)
    if(s.includes('압'))valid(g.id==='front'&&!s.replaceAll('[압]','').includes('압'),'unmarked sound cue in '+s)
    for(const part of s.match(/[가-힣][가-힣\s]*/gu)||[]){
     for(const c of [...part.trim()].slice(0,-1)){
      valid(!['ㄱ','ㅂ','ㄷ','ㅅ','ㅈ','ㅊ','ㅌ','ㅋ','ㅍ','ㄲ','ㅆ','ㅎ'].includes(parts(c)[2]),'stop not at pause in '+part)
     }
    }
   }
   // Starting with the subject markers, new non-pause stops are an allowlist:
   // a glued 이 is not the same as a separate word beginning with the same sound.
   if(i>=65){
    for(const part of s.match(/[가-힣][가-힣\s]*/gu)||[]){
     const line=part.trim()
     for(let j=0;j<line.length-1;j++){
      if(!'ㄱㅂㄷㅅㅈㅊㅌㅋㅍㄲㅆㅎㅄㄵㄳㄼㄽㄾㄺㄻㄿㄶㅀ'.includes(parts(line[j])[2]))continue
      const tail=line.slice(j+1)
      const subject=/^이(?: |$)/u.test(tail)&&(
        (known.has('si-link')&&'옷빗'.includes(line[j]))||
        (known.has('link-trio')&&'빚빛'.includes(line[j]))||
        (known.has('field-subject')&&line[j]==='밭'))
      // Limit the three readings to this ordinary noun and taught contexts.
      // Neither an arbitrary vowel nor a space is a pronunciation rule.
      const field=line[j]==='밭'&&(
        (known.has('field-object')&&/^을(?: |$)/u.test(tail))||
        (known.has('field-below')&&/^ 아래(?:를|예요)?(?: |$)/u.test(tail)))
      valid(subject||field||licensed(line,j),'untaught stop transition in '+line)
     }
    }
    for(const cue of ['오시','비시','비지','비치','빋','옫','받','바틀','바치','바다래']){
     const example=g.id==='tensify-stops'?s.replaceAll('[옫까게]',''):s
     valid(!example.replaceAll('['+cue+']','').includes(cue),'unmarked sound cue in '+s)
    }
   }
   if(tensifyTokens[g.id]||contactTokens[g.id]||bridgeTokens[g.id]||orthoTokens[g.id]||listenTokens[g.id]||typingTokens[g.id]){
    const [written,cues]=tensifyTokens[g.id]||contactTokens[g.id]||bridgeTokens[g.id]||orthoTokens[g.id]||listenTokens[g.id]||typingTokens[g.id]
    const bare=s.replace(/\[([^\]]*)\]/gu,(_,cue)=>{
     valid(cues.has(cue),'untaught reading '+cue)
     return '/'
    })
    valid(!/[\[\]]|[가-힣]ː|ː[가-힣]/u.test(bare),'unmarked sound cue in '+s)
    for(const word of bare.match(/[가-힣]+(?:\s+[가-힣]+)*/gu)||[])valid(written.has(word),'untaught spelling '+word)
   }
   if(i>=76&&i<88){
    const bare=s.replace(/\[[^\]]*\]/gu,'')
    for(const word of words(bare))valid(!cueWords.has(word)&&word!=='히읃','unmarked sound cue in '+s)
    const inCue=words(s.match(/\[[^\]]*\]/gu)?.join(' ')||'')
    for(const word of inCue)valid(cueWords.has(word)||['비시','비치','빋','오시','히읃','잔디'].includes(word),'untaught cue '+word)
    for(const word of words(bare))valid(links.has(word)||forms.has(word),'untaught form '+word)
   }
   // A carrier 의 in 의자 and possessive 의 are not interchangeable.
   if(/(?:돼지|고양이|토끼)의/u.test(s))valid(known.has('ui-owner'),'untaught owner marker')
   for(const word of words(s)){
    if(word.includes('읗'))valid((word==='히읗'&&g.id==='h-name')||(known.has('letter-name-link')&&/^히읗[이을에]?$/u.test(word)),'isolated letter name only: '+word)
    for(const [form,id] of [['예요','copula-open'],['이에요','copula-closed'],['아니요','negative'],['아니에요','negative'],['뭐','what'],['주세요','counter-request'],['보리','r-between'],['차','ch-start'],
     ['코코아','k-aspirated'],['커피','p-aspirated'],['토스트','t-aspirated'],['홍차','h-start'],
     ['배','ae-pear'],['키위','wi-kiwi'],['웨이퍼','we-wafer'],['참외','oe-melon'],
     ['이야기','yae-story'],['얘기','yae-story'],['돼지','wae-pig'],['의자','ui-chair'],
     ['토끼','kk-rabbit'],['딸기','tt-berry'],['빵','pp-bread'],['쌀','ss-rice'],
     ['찌개','jj-stew'],['치즈','ch-cheese'],['지우개','j-eraser'],['국','k-end'],['밥','p-end'],['떡','rice-cake'],['곧','t-end'],['디귿','d-name'],['옷','s-as-t'],['빗','comb'],['빚','debt'],['빛','light'],['밭','field'],['키읔','kh-name'],['앞','front'],['밖','outside'],['빘','ss-drill'],['봐','watch'],['나비','watch'],['를','object-reul'],['을','object-eul'],['아래','below'],['바틀','field-object'],['바치','field-subject'],['바다래','field-below']]){
     if(word.includes(form))valid(known.has(id),'untaught form '+form)
    }
    for(let j=1;j<word.length;j++){
     const last=parts(word[j-1])[2]
     if(!last||parts(word[j])[0]!=='ㅇ')continue
     // The sole deliberate wrong suffix in the closed-form choice is not a reading model.
     if(word==='문예요'&&g.id==='copula-closed'&&l.checks[0].slice(3).includes(text))continue
     // This dictionary entry has a taught ㅁ + 외 link, not a blanket rule
     // for any ㅁ-final word or for two unrelated labels.
     if(j===1&&word.startsWith('참외')&&known.has('oe-melon'))continue
     if(known.has('object-eul')&&word[j]==='을'&&['ㄴ','ㅁ','ㅇ'].includes(last))continue
     if(word[j-1]==='밭'&&((word[j]==='을'&&known.has('field-object'))||
       (word[j]==='이'&&known.has('field-subject'))))continue
     valid(links.has(word)||(word[j]==='이'&&known.has(beforeI[last])),'untaught transition in '+word)
    }
   }
   passed.add(text)
  }
  if(tensifyTokens[g.id]||contactTokens[g.id]||bridgeTokens[g.id]||orthoTokens[g.id]||listenTokens[g.id]||typingTokens[g.id]){
   // Only exclude hidden answer slots, never a prompt/hint of equal value.
   const {write,revisit,...shown}=l
   const tasks=[write,...revisit,...g.variants]
   const visible=strings([shown,studyMaps[g.id],g.check,g.explain,g.listen,g.glossary,g.hints,
     tasks.map(([prompt,,hint])=>[prompt,hint])]).map(keys)
   for(const [,answer] of tasks){
    const needle=keys(answer)
    valid(!visible.some(t=>t.includes(needle)),'repeated or exposed answer '+answer)
   }
  }
  for(const [j,[prompt,answer]] of g.variants.entries()){
   const body=keys(answer)
   valid([...body].map(parts).join('').length<=24,'exceeds on-screen keyboard capacity')
   valid(prompt?.trim()&&g.hints[j]?.trim()&&/^[가-힣]+$/u.test(body),'variant format')
   valid(!prompts.has(keys(prompt)),'duplicate prompt')
   valid(![...responses].some(w=>w.includes(body)||body.includes(w))&&![...exposed].some(w=>w.includes(body)),'repeated or exposed answer '+body)
   prompts.add(keys(prompt))
   responses.add(body)
  }
 }
 return responses.size
}
// A label, a dialogue, and the two post-correction tasks must be new as
// complete outputs even when a later lesson has already been opened.
const examples=[],earlyExamples=new Set(),written=new Set()
for(const [i,l] of course.entries()){
 const g=guides[i],{write,revisit,...body}=l
 const tasks=[write,...revisit,...g.variants]
 const publicText=[body,studyMaps[g.id],g.check,g.explain,g.listen,g.glossary,g.hints,
  tasks.map(([prompt,,hint])=>[prompt,hint])]
 const shown=strings(publicText).map(keys)
 examples.push(...shown)
 if(i<35)for(const example of shown)earlyExamples.add(example)
}
for(const [i,l] of course.entries()){
 for(const [,answer] of [l.write,...l.revisit,...guides[i].variants]){
  const clean=keys(answer)
  if(i>=35){
   assert.ok(!written.has(clean),'reused task: '+answer)
   assert.ok(!examples.some(example=>example.includes(clean)),'already demonstrated: '+answer)
  }
  written.add(clean)
 }
}
// A diagram column or list of glossary headwords can give away an entire
// transcription even when no *single* source string contains the answer.
const samePanel=[]
// Lessons 1–35 sometimes ask for a demonstrated syllable or word (e.g. 아,
// 토스트). Protect every transfer and the *unseen* early tasks, respecting
// word boundaries: 옷이 [오시] is not a demonstration of the drill 이오.
const panelLine=parts=>parts.join('').normalize('NFC').replace(/[^가-힣]/gu,'')
const tokenLine=text=>'|'+words(text).join('|')+'|'
const legacy=[]
for(const [i,l] of course.slice(0,76).entries()){
 const tasks=[l.write,...l.revisit,...guides[i].variants]
 for(const [q,[,answer]] of tasks.entries()){
  const clean=keys(answer)
  if(i<35&&q<4&&earlyExamples.has(clean))continue
  legacy.push({lesson:i+1,answer,needle:i<35?tokenLine(answer):clean})
 }
}
function checkLegacy(parts,n){
 const line=panelLine(parts)
 const tokens=tokenLine(parts.join(' '))
 for(const {lesson,answer,needle} of legacy){
  assert.ok(!(lesson<36?tokens:line).includes(needle),
    'Lesson '+n+' panel exposes lesson '+lesson+' answer: '+answer)
 }
}
// A learner can ignore bracketed readings and copy just the highlighted
// headwords. Keep the full panel scan and also test this orthography-only view.
const withoutReadings=parts=>parts.map(t=>String(t??'').replace(/\[[^\]]*\]/gu,' '))
assert.throws(()=>checkLegacy(withoutReadings(['빗','[빋]','빚']),110),/exposes lesson 58 answer: 빗, 빚/)
assert.throws(()=>checkLegacy(withoutReadings(['빚','빗','[빋]','빛']),110),/exposes lesson 59 answer: 빚, 빗, 빛/)
for(const [i,g] of guides.entries()){
 const l=course[i]
 const panel=parts=>{
  if(i>=107){
   const printed=withoutReadings(parts)
   checkLegacy(printed,i+1)
   samePanel.push(panelLine(printed))
  }
  samePanel.push(panelLine(parts))
  if(i>=76)checkLegacy(parts,i+1)
 }
 const heads=g.glossary.map(([word])=>word)
 panel(heads)
 if(i>=76){
  const recap=[g.check,g.explain,g.listen,...g.glossary.flat()]
  panel([g.listen,...heads])
  panel(recap)
  panel([l.word,l.meaning,l.goal,...recap])
  panel([l.word,l.ja,l.compare,...recap])
 }else{
  // In 0A, only the question and explanation join the learner's screen.
  const recap=[g.check,g.explain]
  for(const view of [recap,[l.word,l.meaning,l.goal,...recap],[l.word,l.ja,l.compare,...recap]]){
   checkLegacy(view,i+1)
   panel(view)
  }
 }
 for(const [word,title,text,meaning] of l.steps)panel([word,meaning,title,text])
 for(const [,a,,b,,c] of l.checks)panel([a,b,c])
 for(const [,,...rows] of Object.values(studyMaps[g.id]||{})){
  for(const row of rows)panel(row)
  for(let k=0;k<3;k++)panel(rows.map(row=>row[k]))
 }
}
// The off-route copy and check panels are displayed one item at a time.
// Do not join different screens or count post-submission answer reveals.
for(const pieces of [
 ...Object.values(typingModels).flat().map(([word,meaning])=>[word,meaning]),
 ...readingEdges.flatMap(([,prompt,yes,no,why])=>[[prompt,yes,no],[yes,why]]),
 ...stageListening.map(([,gloss,,reason])=>[gloss,reason]),
 ...stageDictation.map(([prompt,,,reason])=>[prompt,reason]),
 ...timedPractice.map(([prompt])=>[prompt]),[stageKeyboard[0]]
]){
 for(const panel of [pieces,withoutReadings(pieces)]){
  checkLegacy(panel,116)
  samePanel.push(panelLine(panel))
 }
}
for(const [,answer] of [...stageDictation,...timedPractice,stageKeyboard,...stageListening.map(([s])=>['',s])]){
 const clean=keys(answer)
 assert.ok(!samePanel.some(t=>t.includes(clean)),'showed a workshop answer: '+answer)
}
// Lesson 10's old explanation supplied its D4 spelling before the learner tried.
assert.throws(()=>checkLegacy(['안','암'],10),/exposes lesson 10 answer: 암/)
// Regression: these two adjacent glossary entries revealed lesson 65's D4.
assert.throws(()=>checkLegacy(['히읗','키읔'],77),/exposes lesson 65 answer: 히읗, 키읔/)
assert.throws(()=>checkLegacy(['우오'],77),/exposes lesson 2 answer: 우오/)
assert.throws(()=>checkLegacy(['이오'],77),/exposes lesson 2 answer: 이오/)
assert.doesNotThrow(()=>checkLegacy(['옷이','[오시]'],81))
for(const [i,l] of course.entries()){
 if(i<76||i>=116)continue
 const g=guides[i]
 const coverage=[l.word,g.listen,...l.steps.map(([word])=>word),...g.glossary.map(([word])=>word)]
 const tasks=[l.write,...l.revisit,...g.variants]
 for(const [,answer] of tasks){
  const clean=keys(answer)
  assert.ok(!samePanel.some(t=>t.includes(clean)),'gave away a full answer on a single panel: '+answer)
  if(g.id==='spacing-punctuation'&&answer===l.revisit[1][1]){
   assert.equal(answer,'2월 5일')
   assert.ok(!samePanel.some(t=>t.includes(panelLine([answer]))),'date units exposed on one panel')
  }else assert.ok(/^[가-힣]+(?:(?:,? )[가-힣]+)*[?.]?$/u.test(answer))
  assert.ok([...clean].map(parts).join('').length<=24)
 }
 assert.ok(coverage.every(word=>/^[가-힣]+(?: [가-힣]+)*[?.]?$/u.test(word)),'orthographic fields')
 assert.ok(l.steps.every(([word,,text,meaning])=>text.trim()&&(word===l.word||meaning?.trim())))
 assert.ok(l.compare.includes('日语')&&l.compare.length>20)
 assert.ok(Object.keys(studyMaps[g.id]).length>=2)
 for(const check of l.checks)for(const k of [4,6]){
  const step=Number(check[k].match(/第 (\d+) 步/u)?.[1])
  assert.ok(l.steps[step-1],'missing numbered reason in '+l.lessonId)
 }
}
for(const [id,maps] of Object.entries(studyMaps)){
 const lesson=course.find(l=>l.lessonId===id)
 assert.ok(lesson,'unattached study diagram '+id)
 for(const [anchor,[mode,caption,...rows]] of Object.entries(maps)){
  assert.ok(lesson.steps[Number(anchor)-1]&&caption.trim(),'missing diagram anchor or caption')
  assert.ok(['flow','parts','stack'].includes(mode))
  assert.ok(rows.length>=2&&rows.every(row=>row.length===3&&row.every(v=>v.trim())))
 }
}
// The first lessons must work without Japanese or a device voice. Keep the
// unfamiliar combination out of the example that teaches how to build it.
for(const [i,l] of course.slice(0,56).entries()){
 const g=guides[i]
 assert.ok(studyMaps[g.id],'missing beginner diagram: '+g.id)
 l.checks.forEach((choice,q)=>{
  for(const reason of [choice[4],choice[6]])assert.ok(reason.includes('第 '+g.back[q]+' 步'),g.id+' wrong recap')
 })
 for(const [,answer,hint] of l.revisit){
  const step=Number(hint?.match(/回看第 (\d+) 步/u)?.[1])
  assert.ok(l.steps[step-1]&&!hint.includes(answer),g.id+' missing or revealing review hint')
 }
}
// The two halves of the corrective exchange must not be printed on the
// same lesson-32 panel, even in reverse order (example first, question below).
const cocoa=guides[31].variants[0][1].split('? ')
assert.equal(cocoa.length,2)
for(const step of course[31].steps){
 const visible=keys(step.join(' '))
 assert.ok(!cocoa.every(line=>visible.includes(keys(line))),'paired cocoa task displayed together')
}
// Later role-play must not supply the earlier coffee D4 or tea production task.
for(const [lesson,earlier] of [[course[33],course[32].revisit[1]],[course[34],course[27].write]]){
 assert.ok(!strings(lesson.steps).some(text=>keys(text).includes(keys(earlier[1]))),
  'a later role-play exposes an earlier practice answer: '+earlier[1])
}
// A later role-play must not model the milk correction used on day 11 of lesson 20.
assert.ok(!strings(course[38].steps).some(text=>keys(text).includes(keys(course[19].revisit[2][1]))),
 'a later role-play exposes the milk correction')
// Change the object in the model, not the learner's earlier answer or record.
for(const [number,earlier] of [[41,course[21].write],[42,course[23].revisit[2]],[44,course[21].write]]){
 assert.ok(!strings(course[number-1].steps).some(text=>keys(text).includes(keys(earlier[1]))),
  'lesson '+number+' reveals an earlier response: '+earlier[1])
}
// Contrast the two codas and practise customer turns without handing over the full lines.
for(const earlier of [course[29].revisit[1],course[23].revisit[2]]){
 assert.ok(!strings(course[45].steps).some(text=>keys(text).includes(keys(earlier[1]))),
  'counter rehearsal displays a complete review line: '+earlier[1])
}
// Prompt the speaker change without printing the customer's entire question.
assert.ok(!strings(course[48].steps).some(text=>keys(text).includes(keys(course[23].revisit[2][1]))),
 'the cheese counter displays the customer question')
// The confirmation with cucumber belongs to lesson 20's D4, not lesson 18's model.
assert.ok(!strings([course.slice(0,19),guides.slice(0,19),studyMaps.negative]).some(t=>
 keys(t).includes(keys(course[19].revisit[1][1]))),'early example reveals the full confirmation')
assert.ok(course[0].steps[0][2].includes('没声音'))
assert.ok(course[1].steps[1][2].includes('叫它主笔'))
assert.ok(!strings([course[2].steps,course[2].checks,course[2].write[0],course[2].write[2],
 studyMaps['n-start'],guides[2].glossary,guides[2].explain]).some(t=>t.includes(course[2].write[1])))
const total=validate(course,guides)
// A spelling such as 참외 is not a license to link any consonant to 외.
// Likewise a task may not quietly reveal a first answer in its own hint.
const withHint=(text,where=38)=>guides.map((g,i)=>i===where?{...g,hints:[text,g.hints[1]]}:g)
assert.throws(()=>validate(course,withHint('몸외')),/untaught transition in 몸외/)
assert.throws(()=>validate(course,withHint(guides[38].variants[0][1])),/repeated or exposed answer/)
assert.throws(()=>validate(course,withHint('고양이의 모자',41)),/untaught owner marker/)
assert.throws(()=>validate(course,withHint(guides[42].variants[0][1],42)),/repeated or exposed answer/)
// At this point doubled consonants have only been taught as onsets.
assert.throws(()=>validate(course,withHint('밖',46)),/untaught final in 밖/)
assert.throws(()=>validate(course,withHint('쌀',45)),/untaught letter ㅆ/)
assert.throws(()=>validate(course,withHint(guides[46].variants[1][1],46)),/repeated or exposed answer/)
// Knowing every onset and vowel does not imply knowing these words or finals.
assert.throws(()=>validate(course,withHint('찌개',46)),/untaught letter ㅉ/)
assert.throws(()=>validate(course,withHint('치즈',47)),/untaught form 치즈/)
assert.throws(()=>validate(course,withHint('지우개',48)),/untaught form 지우개/)
assert.throws(()=>validate(course,withHint('직',49)),/untaught final in 직/)
assert.throws(()=>validate(course,withHint(guides[49].variants[0][1],49)),/repeated or exposed answer/)
// Known onsets unlock as finals individually, not all at once.
assert.throws(()=>validate(course,withHint('밥',50)),/untaught final in 밥/)
assert.throws(()=>validate(course,withHint('떡',51)),/untaught form 떡/)
assert.throws(()=>validate(course,withHint('닫',52)),/untaught final in 닫/)
for(const sample of ['국이에요','밥 주세요','국밥','떡만']){
 assert.throws(()=>validate(course,withHint(sample,52)),/stop not at pause/)
}
assert.throws(()=>validate(course,withHint(guides[52].variants[0][1],52)),/repeated or exposed answer/)
// Written ㅅ is taught first in lesson 56. Do not silently introduce
// other spellings with that sound or the special liaison in letter names.
assert.throws(()=>validate(course,withHint('디귿',53)),/untaught form 디귿/)
assert.throws(()=>validate(course,withHint('옷',54)),/untaught final in 옷/)
assert.throws(()=>validate(course,withHint('옫',55)),/unmarked sound cue/)
assert.throws(()=>validate(course,withHint('[옫] 또는 옫',55)),/unmarked sound cue/)
assert.throws(()=>validate(course,withHint('값',55)),/untaught letter ㅄ/)
for(const sample of ['꽃','솥','낮','있']){
 assert.throws(()=>validate(course,withHint(sample,55)),/untaught final/)
}
for(const [index,sample] of [[53,'곧 가요'],[54,'디귿이'],[55,'옷이에요'],[55,'옷 주세요']]){
 assert.throws(()=>validate(course,withHint(sample,index)),/stop not at pause/)
}
assert.throws(()=>validate(course,withHint(guides[55].variants[0][1],55)),/repeated or exposed answer/)
// The sound cue is not a possible label. Homophones do not authorize
// each other's spelling before the next lesson or imply that linking is known.
for(const [index,word] of [[55,'빗'],[56,'빚'],[57,'빛']]){
 assert.throws(()=>validate(course,withHint(word,index)),/untaught form|untaught final/)
}
for(const [index,word] of [[56,'빗이'],[57,'빚 주세요'],[58,'빛도']]){
 assert.throws(()=>validate(course,withHint(word,index)),/stop not at pause/)
 assert.throws(()=>validate(course,withHint('读作 [빋]，写 빋',index)),/unmarked sound cue/)
 assert.throws(()=>validate(course,withHint(guides[index].variants[1][1],index)),/repeated or exposed answer/)
}
for(const form of ['밭','밖','앞','있','히읗','키읔']){
 assert.throws(()=>validate(course,withHint(form,58)),/untaught final/)
}
// ㅌ is allowed at a pause, not in the linked or preconsonantal cases.
for(const sample of ['밭이','밭을','밭 아래','밭도','밭 주세요']){
 assert.throws(()=>validate(course,withHint(sample,59)),/stop not at pause/)
}
for(const sample of ['받','[받] 写 받']){
 assert.throws(()=>validate(course,withHint(sample,59)),/unmarked sound cue/)
}
for(const sample of ['엌','앞','밖','있','히읗'])assert.throws(()=>validate(course,withHint(sample,59)),/untaught final/)
assert.throws(()=>validate(course,withHint(guides[59].variants[1][1],59)),/repeated or exposed answer/)
// Two new terminal spellings at the previously taught stops.
// Letter-name exceptions and connected readings of the direction noun are not yet taught.
assert.throws(()=>validate(course,withHint('앞',60)),/untaught final/)
for(const [i,wrong,connected] of [[60,'키윽',['키읔이','키읔을','키읔도','키읔 아래']],[61,'압',['앞에','앞이','앞도','앞만','앞 문']]]){
 for(const cue of [wrong,'['+wrong+'] 写 '+wrong])assert.throws(()=>validate(course,withHint(cue,i)),/unmarked sound cue/)
 for(const form of connected)assert.throws(()=>validate(course,withHint(form,i)),/stop not at pause/)
 for(const form of ['밖','있','히읗'])assert.throws(()=>validate(course,withHint(form,i)),/untaught final/)
 for(const [,answer] of guides[i].variants)assert.throws(()=>validate(course,withHint(answer,i)),/repeated or exposed answer/)
}
// A later example could otherwise reveal the single-block repair for lesson 23.
assert.throws(()=>validate(course,withHint('부엌',60)),/repeated or exposed answer 부/)
// A doubled onset has its own final-position gate. The exercise block
// is an invented contrast with the comb, not a conjugation or a new word.
assert.throws(()=>validate(course,withHint('밖',61)),/untaught final/)
assert.throws(()=>validate(course,withHint('빘',62)),/untaught final/)
for(const [i,cue,connected] of [[62,'박',['밖에','밖이','밖도','밖 하나']],[63,'빋',['빘이','빘 하나']]]){
 for(const sample of [cue,'['+cue+'] 写 '+cue])assert.throws(()=>validate(course,withHint(sample,i)),/unmarked sound cue/)
 for(const sample of connected)assert.throws(()=>validate(course,withHint(sample,i)),/stop not at pause/)
 for(const sample of ['히읗','값'])assert.throws(()=>validate(course,withHint(sample,i)),/untaught final|untaught letter/)
 for(const [,answer] of guides[i].variants)assert.throws(()=>validate(course,withHint(answer,i)),/repeated or exposed answer/)
}
// No arbitrary ㅎ-final spelling or linked reading is licensed by this one name.
assert.throws(()=>validate(course,withHint('히읗',63)),/untaught final/)
for(const sample of ['놓','좋','하얗'])assert.throws(()=>validate(course,withHint(sample,64)),/untaught final/)
for(const sample of ['읗','다읗','나히읗'])assert.throws(()=>validate(course,withHint(sample,64)),/isolated letter name only/)
for(const sample of ['히읗이','히읗만','히읗 아래','히읗 주세요'])assert.throws(()=>validate(course,withHint(sample,64)),/stop not at pause/)
for(const sample of ['히읃','[읃]','[히읃] 写 히읃'])assert.throws(()=>validate(course,withHint(sample,64)),/unmarked sound cue/)
for(const [,answer] of guides[64].variants)assert.throws(()=>validate(course,withHint(answer,64)),/repeated or exposed answer/)
for(const [i,sample] of [[65,'빗이'],[66,'옷이'],[67,'빚이'],[67,'빛이'],[68,'밭이'],[68,'빗 이'],[68,'빛이에요'],[68,'빚 아래']]){
 assert.throws(()=>validate(course,withHint(sample,i)),/untaught stop transition|untaught final/)
}
for(const cue of ['오시','비시','비지','비치','빋','옫']){
 assert.throws(()=>validate(course,withHint(cue,68)),/unmarked sound cue/)
}
for(let i=65;i<course.length;i++)for(const [,answer] of guides[i].variants){
 assert.throws(()=>validate(course,withHint(answer,i)),/repeated or exposed answer/)
}
for(const [i,w] of [[68,'봐요'],[68,'나비'],[69,'를'],[70,'을'],[71,'물을']]){
 assert.throws(()=>validate(course,withHint(w,i)),/untaught/)
}
for(const [i,sample] of [[71,'밭을'],[72,'밭이'],[73,'아래'],[74,'밭 아래'],[75,'밭아래'],
 [75,'밭 아래에'],[75,'밭 이'],[75,'밭 을'],[75,'밭이에요'],[75,'밭 앞'],[75,'앞 아래'],[75,'빗을'],[75,'밭을도']]){
 assert.throws(()=>validate(course,withHint(sample,i)),/untaught/)
}
for(const [i,sample] of [[71,'[바틀]'],[72,'[바치]'],[74,'[바다래]']]){
 assert.throws(()=>validate(course,withHint(sample,i)),/untaught form/)
}
for(const cue of ['받','바틀','바치','바다래']){
 assert.throws(()=>validate(course,withHint('['+cue+'] 写 '+cue,75)),/unmarked sound cue/)
}
// An allowed stop spelling is not a license to attach any other ending,
// and a sound cue never grants permission to spell a word that way.
for(const [i,sample] of [[75,'디귿이'],[76,'티읕도'],[76,'키읔 이'],[76,'꽃을'],[76,'같이'],
 [77,'꽃 아래에'],[77,'꽃위'],[77,'겉 위'],[77,'밭 위'],[77,'놓다'],[77,'값'],[78,'놓고'],
 [78,'좋다'],[79,'좋아요'],[79,'놓아'],[79,'옷아'],[80,'놓는'],[80,'놓소'],[81,'놓고도'],
 [81,'놓아도'],[81,'하얗다'],[81,'많아'],[81,'좋는'],[81,'놓 의자'],[81,'꽃잎']]){
 assert.throws(()=>validate(course,withHint(sample,i)),/untaught/)
}
for(const [i,cue] of [[76,'디그시'],[76,'키으기'],[77,'구치다'],[77,'마싣따'],[78,'노타'],
 [79,'노치'],[80,'조아요'],[81,'논는']]){
 assert.throws(()=>validate(course,withHint('['+cue+'] 还写成 '+cue,i)),/unmarked sound cue/)
}
// All eleven cluster keys are gated. Knowing a cluster is not a licence
// for every vowel, every following word or a phonetic spelling.
for(const [i,word] of [[81,'값'],[81,'앉다'],[81,'넋'],[82,'값이'],[82,'앉아요'],[82,'없어요'],
 [83,'넓다'],[83,'외곬'],[83,'핥다'],[84,'읽다'],[84,'삶'],[84,'읊다'],[85,'많다'],[85,'싫다'],
 [85,'닭 앞에'],[86,'값없다'],[87,'닭앞에'],[87,'값 을'],[87,'읽으면'],[87,'앉고'],[87,'닭 옷이']]){
 assert.throws(()=>validate(course,withHint(word,i)),/untaught/)
}
for(const [i,cue] of [[82,'안따'],[83,'갑씨'],[84,'밥따'],[85,'일꼬'],[86,'실레'],[87,'가법따']]){
 assert.throws(()=>validate(course,withHint('['+cue+'] 写 '+cue,i)),/unmarked sound cue/)
}
assert.throws(()=>validate(course,withHint('[업서요]',83)),/untaught/)
assert.throws(()=>validate(course,withHint('[만하요]',86)),/untaught/)
// Reject premature boundaries, unmarked readings, wrong tense consonants,
// overgeneralisation to loanwords/particles and missing/extra word breaks.
for(const [i,value] of [[87,'국밥'],[88,'옷가게'],[88,'옫까게'],[88,'[옫] 옫'],[88,'[옫가게]'],
 [88,'학꾜'],[88,'국빱'],[88,'[궁물]'],[88,'신고'],[89,'신꼬'],[89,'[신꼬]'],[89,'[안끼다]'],
 [89,'[산또]'],[89,'여덟 도'],[89,'결심'],[90,'[일끼]'],[90,'[일빤]'],[90,'[발뾰]'],
 [90,'[절쩔하다]'],[90,'갈 곳'],[91,'갈곳'],[91,'할수'],[91,'할께요'],[91,'할 게요'],
 [91,'할 수록'],[91,'먹을수'],[91,'먹을것'],[91,'[갈꼳] 갈꼳']]){
 assert.throws(()=>validate(course,withHint(value,i)),/untaught|unmarked/)
}
for(const [i,deps] of [[88,[83,86]],[89,[79,85,86,89]],[90,[30,89]],[91,[90,91]]]){
 const l=course[i],g=guides[i]
 assert.deepEqual([...g.requires],deps)
 assert.equal(g.variants.length,2)
 assert.ok(l.steps.length>=10)
 for(const [,answer] of [l.write,...l.revisit,...g.variants]){
  assert.throws(()=>validate(course,withHint(answer,i)),/repeated or exposed answer/)
 }
}
// Missing case boundaries, exchanged direction, stale tense rules, wrong
// place of articulation, spaced compounds and unmarked cue regressions.
for(const [i,value] of [[91,'먹는'],[92,'[굼물]'],[92,'[꼼만]'],[92,'[업는]'],[92,'[강ː기]'],
 [92,'궁물'],[92,'학 년'],[92,'심리'],[93,'심니'],[93,'[종로]'],[93,'[심리]'],[93,'협력'],
 [94,'독닙'],[94,'동닙'],[94,'[협력]'],[94,'[응뇨수]'],[94,'신라'],[95,'[신나]'],
 [95,'[연낙]'],[95,'일년'],[95,'달 님'],[95,'생산량'],[96,'[생살량]'],[96,'[결단녁]'],
 [96,'결딴녁'],[96,'[상결례]'],[96,'구근 류'],[96,'서울역']]){
 assert.throws(()=>validate(course,withHint(value,i)),/untaught|unmarked/)
}
for(const [i,deps,back,count] of [[92,[51,52,54,56,59,62,78,82,83,89,92],[7,5,10],13],
 [93,[10,11,29,42,93],[2,7,8],9],[94,[93,94],[3,7,5],9],
 [95,[30,87,94,95],[2,6,8],10],[96,[42,91,95,96],[3,5,9],10]]){
 const l=course[i],g=guides[i],tasks=[l.write,...l.revisit,...g.variants]
 assert.deepEqual([...g.requires],deps)
 assert.deepEqual([...g.back],back)
 assert.equal(g.variants.length,2)
 assert.ok(l.steps.length>=count)
 for(const [,answer] of tasks){
  assert.throws(()=>validate(course,withHint(answer,i)),/repeated or exposed answer/)
 }
}
// Unit 28: reject guessed insertions, replacing a written interfix with a sound,
// over-extending a reading of ㅢ, and promoting casual vowels to spelling.
for(const [i,value] of [[96,'꽃잎'],[97,'[꼰니]'],[97,'[서우력]'],[97,'[그뇨일]'],[97,'식용 유'],
 [98,'[나무가지]'],[98,'[나묻가지]'],[98,'나문닙'],[98,'[빔물]'],[98,'숫자'],
 [99,'숫짜'],[99,'최대값'],[99,'갯수'],[99,'인삿말'],[99,'[숟ː자]'],
 [100,'[이사]'],[100,'[주ː에]'],[100,'의사 의자'],[100,'[희망]'],[100,'[무늬]'],
 [101,'그리구'],[101,'먹꾸'],[101,'[먹고]'],[101,'[왜ː투]'],[101,'먹 고']]){
 assert.throws(()=>validate(course,withHint(value,i)),/untaught|unmarked/)
}
for(const [i,deps,back,count] of [[97,[22,59,62,69,78,93,96],[5,6,8],12],
 [98,[28,30,36,56,57,68,75,89,93,98],[2,8,8],10],[99,[36,39,54,83,99],[8,5,9],11],
 [100,[3,25,26,42,43,59,66,67,98],[3,9,10],11],[101,[24,36,38,39,41,66,67,70,71,79,80,89,99,101],[3,9,10],11]]){
 const l=course[i],g=guides[i],tasks=[l.write,...l.revisit,...g.variants]
 assert.deepEqual([...g.requires],deps)
 assert.deepEqual([...g.back],back)
 assert.equal(g.variants.length,2)
 assert.ok(l.steps.length>=count)
 for(const [,answer] of tasks){
  assert.throws(()=>validate(course,withHint(answer,i)),/repeated or exposed answer/)
 }
}
// Unit 29: reject unlicensed speech cues and writing, including tutorial
// counterexamples outside their single, clearly identified correction step.
for(const [i,value] of [[101,'띄어쓰기'],[102,'[뜨어쓰기]'],[102,'나비 가'],[102,'빵이커요'],
 [103,'김 민수씨'],[103,'김민수씨'],[103,'[이월오일]'],[104,'[역사]'],[104,'[근로]'],[104,'역싸'],[104,'근노'],
 [105,'가아요'],[105,'마서요'],[105,'[머거]'],[106,'꼰닙'],[106,'[닥고기]'],[106,'[한국말]'],[106,'[업서요]']]){
 assert.throws(()=>validate(course,withHint(value,i)),/untaught|unmarked|unlicensed/)
}
for(const [i,deps,back,count,maps] of [[102,[25,27,43,47,66,67,70,71,72,75,79,92,101,102],[4,6,4],11,5],
 [103,[13,19,20,33,36,42,101,103],[2,10,8],12,4],[104,[89,96,97,103,104],[2,7,3],12,5],
 [105,[16,19,24,26,31,33,66,67,70,71,79,89,103,104,105],[5,9,5],12,5],[106,[69,77,78,80,81,82,84,86,88,89,92,93,96,97,98,99,100,101,102,106],[10,7,8],14,6]]){
 const l=course[i],g=guides[i],tasks=[l.write,...l.revisit,...g.variants]
 assert.deepEqual([...g.requires],deps)
 assert.deepEqual([...g.back],back)
 assert.equal(g.variants.length,2)
 assert.ok(l.steps.length>=count)
 assert.ok(Object.keys(studyMaps[g.id]).length>=maps)
 for(const [,answer,hint] of [l.write,...l.revisit,...g.variants.map(([p,a],j)=>[p,a,g.hints[j]])]){
  assert.ok(l.steps[Number(hint.match(/回看第 (\d+) 步/u)?.[1])-1]&&hint.length>20)
  assert.throws(()=>validate(course,withHint(answer,i)),/repeated or exposed answer/)
 }
}
// A nonexistent full form would also reveal a protected lesson-2 sound drill.
assert.throws(()=>validate(course,withHint('오아요',105)),/repeated or exposed answer 오아/)
// Three visibly incomplete notes before opening their paper check. These
// are illustrations, not another way to obtain credit for the six targets.
for(const line of ['고양이가 구두를 봐요','고양이의 모자','구두 아래']){
 assert.ok(guides[102].check.includes(line.replaceAll(' ','')))
 assert.ok(guides[102].explain.includes(line))
}
const datePreview=strings([course[103].steps,course[103].checks,studyMaps['spacing-punctuation'],guides[103].glossary])
for(const field of datePreview)assert.doesNotMatch(field,/(?:^|[^0-9])(?:2\s*월|5\s*일)/u)
for(const lesson of guides.slice(102,107)){
 for(const [kind,caption] of Object.values(studyMaps[lesson.id])){
  if(kind==='parts')assert.doesNotMatch(caption,/左列|中列|右列|上一行|下一行/u)
 }
}
assert.match(course[106].steps[13][2],/最下方的读音.*中间的写法/u)
// Unit 30: writing, exact sound cues and transfer keys are disjoint.
for(const [i,value] of [[107,'[빨]'],[107,'뿔딸'],[108,'그두'],[108,'[조요]'],[109,'무니'],[109,'궁물'],[109,'국빱'],[109,'[업서요]'],[110,'[무리예요]'],[110,'푸리'],[110,'달이커요']]){
 assert.throws(()=>validate(course,withHint(value,i)),/untaught|unmarked|unlicensed|exposed/)
}
for(const [i,prereqs,back,count] of [
 [107,[22,30,36,44,45,46,48,50,102,106,107],[4,10,1],11],
 [108,[5,6,16,19,25,32,33,38,102,106,108],[3,8,3],10],
 [109,[57,58,59,66,78,81,84,88,89,92,93,97,98,107,109],[5,3,6],10],
 [110,[17,19,20,28,30,31,66,67,70,72,81,103,104,106,108,109,110],[2,4,8],10]
]){
 const l=course[i],g=guides[i]
 assert.deepEqual([...g.requires],prereqs)
 assert.deepEqual([...g.back],back)
 assert.ok(l.steps.length>=count&&Object.keys(studyMaps[g.id]).length>=5)
 assert.equal(g.variants.length,2)
 l.checks.forEach((check,k)=>{
  for(const j of [4,6])assert.ok(check[j].includes('第 '+g.back[k]+' 步'))
 })
 for(const [,key,hint] of [l.write,...l.revisit,...g.variants.map(([p,a],k)=>[p,a,g.hints[k]])]){
  const n=Number(hint.match(/回看第 (\d+) 步/u)?.[1])
  assert.ok(l.steps[n-1]&&hint.length>20)
  assert.throws(()=>validate(course,withHint(key,i)),/repeated or exposed answer/)
 }
}
// A pronunciation is not a valid spelling, nor is a written letter a
// license to preview an unrelated word on a keyboard diagram.
for(const [i,value] of [[111,'외국인'],[112,'[왜]'],[113,'무니'],[114,'[만하요]'],[115,'[꼬시]']]){
 assert.throws(()=>validate(course,withHint(value,i)),/untaught|unmarked|unlicensed|exposed/)
}
console.log('OK · '+course.length+' guides · '+total+' transfer tasks · prerequisites, anchors, letters, finals, liaison and answer reuse')
