globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as __exportAll } from "./runner-BYp5a4HS_CdlrjXEt.mjs";
import { S as tableExists, T as validateIdentifier, a as currentTimestamp, c as executeAtomicBatchIfSupported, g as listTablesLike, h as listTableColumns, o as currentTimestampValue, r as columnExists, s as detectDialect, u as isPostgres } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { s as isI18nEnabled } from "./config_DV0ghPXI.mjs";
import { n as getRequestContext } from "./request-context_C2ticOgw.mjs";
import { t as readStagedSlug } from "./staged-slug-qoftep2q_cTHcfK3j.mjs";
import { u as invalidateCollectionCache } from "./object-cache-6lzunRUF_CYaAznvE.mjs";
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
import { c as isIndexableFieldType, i as REPEATER_SUB_FIELD_TYPES, l as isStoragelessField, o as RESERVED_COLLECTION_SLUGS, r as FIELD_TYPE_TO_COLUMN, s as RESERVED_FIELD_SLUGS, u as isStoragelessFieldRow } from "./types-BmBK2cqf_YT9lei7X.mjs";
import { t as withTransaction } from "./transaction-Bm2waBam_mAdFXkEJ.mjs";
import { t as jsonTextValues } from "./json-recordset-hC0O4gx4_I_BAt8eZ.mjs";
import { a as finalizeMediaUsageCollectionCapture, c as installPreparedMediaUsageCollectionCapture, i as continueMediaUsageActivation, l as markMediaUsageCollectionCaptureReady, o as findResumableMediaUsageCollectionCaptureId, r as canResumeMediaUsageCollectionCapture, t as MediaUsageActivationVersionMismatchError, u as prepareMediaUsageCollectionCapture } from "./activation-CJQzRRxT_aSWTyPsl.mjs";
import { o as buildCanonicalSha256Fingerprint, r as MediaUsageRepository, s as buildMediaUsageProjectionFingerprint, t as MediaRepository } from "./media-s6XVC1aI_CVVwOyfW.mjs";
import "./normalize_nVL6taSS.mjs";
import { r as normalizeMime } from "./mime-bAmSwTpo_B4jsLwaR.mjs";
import { i as storageKeyFromLocalMediaFileUrl } from "./url_DZlz3mXk.mjs";
import { t as FTSManager } from "./fts-manager-CN8eY5XV_B675zAxf.mjs";
import { a as deleteSharedCollectionRecords, i as deleteActivatedMediaUsageCollection, n as MediaUsageWorkRepository, o as isMediaUsageCollectionSlugDeleting, r as collectionDeletionCurrentTimestamp, t as MediaUsageCollectionDeletionRepository } from "./media-usage-work-DN5eysS9_quv-Cs27.mjs";
import { a as invalidateSchemaCache } from "./zod-generator-CHQYAK9Q_DjCgbvNh.mjs";
import { r as loadSiteOrigin } from "./site-url-enes-MbI_DbW4-zar.mjs";
import { t as isPortableTextVideoBlock } from "./video_O942GRaA.mjs";
import { r as isTransferError, t as TransferError } from "./errors-D-uixL9H_ozsnrRg_.mjs";
import { n as TRANSFER_LIMITS, r as canonicalJson, s as rowsPerInsert } from "./canonical-C7eKg8kP_DgnR0trt.mjs";
import { t as canonicalDigest } from "./digest-CH57fq06_Cmsr2UjF.mjs";
import { i as resetRegisteredCollectionsCache } from "./collection-slugs-cache-CSmLzLbc_DZhUtk68.mjs";
import { t as SCHEMA_SLUG_PATTERN } from "./slug-BYgtHlFL_DecT4G7l.mjs";
import { t as compileUrlPattern } from "./url-pattern-CIEosCUp_LA7uewog.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
import { s as ulid } from "./browser_B86sym2S.mjs";
// node_modules/emdash/dist/dev-typegen-Dtl8AfS6.mjs
var DEV_TYPEGEN_REFRESH_GLOBAL = "__emdashDevTypegenRefresh";
function refreshDevTypes() {
	if (typeof Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": void 0,
		"SSR": true
	}, { _: "/Volumes/DATA/emdash/optikalbahari/node_modules/.bin/astro" }) === "undefined" || !Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": void 0,
		"SSR": true
	}, { _: "/Volumes/DATA/emdash/optikalbahari/node_modules/.bin/astro" }).DEV) return;
	try {
		const fn = Reflect.get(globalThis, DEV_TYPEGEN_REFRESH_GLOBAL);
		if (typeof fn === "function") fn();
	} catch (error) {
		console.error("[emdash] dev typegen refresh failed:", error);
	}
}
// node_modules/htmlparser2/node_modules/entities/lib/esm/generated/decode-data-html.js
var decode_data_html_default = new Uint16Array("ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻\"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻\xA0ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌".split("").map((c) => c.charCodeAt(0)));
// node_modules/htmlparser2/node_modules/entities/lib/esm/generated/decode-data-xml.js
var decode_data_xml_default = new Uint16Array("Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map((c) => c.charCodeAt(0)));
// node_modules/htmlparser2/node_modules/entities/lib/esm/decode_codepoint.js
var _a;
var decodeMap = /* @__PURE__ */ new Map([
	[0, 65533],
	[128, 8364],
	[130, 8218],
	[131, 402],
	[132, 8222],
	[133, 8230],
	[134, 8224],
	[135, 8225],
	[136, 710],
	[137, 8240],
	[138, 352],
	[139, 8249],
	[140, 338],
	[142, 381],
	[145, 8216],
	[146, 8217],
	[147, 8220],
	[148, 8221],
	[149, 8226],
	[150, 8211],
	[151, 8212],
	[152, 732],
	[153, 8482],
	[154, 353],
	[155, 8250],
	[156, 339],
	[158, 382],
	[159, 376]
]);
/**
* Polyfill for `String.fromCodePoint`. It is used to create a string from a Unicode code point.
*/
var fromCodePoint = (_a = String.fromCodePoint) !== null && _a !== void 0 ? _a : function(codePoint) {
	let output = "";
	if (codePoint > 65535) {
		codePoint -= 65536;
		output += String.fromCharCode(codePoint >>> 10 & 1023 | 55296);
		codePoint = 56320 | codePoint & 1023;
	}
	output += String.fromCharCode(codePoint);
	return output;
};
/**
* Replace the given code point with a replacement character if it is a
* surrogate or is outside the valid range. Otherwise return the code
* point unchanged.
*/
function replaceCodePoint(codePoint) {
	var _a;
	if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) return 65533;
	return (_a = decodeMap.get(codePoint)) !== null && _a !== void 0 ? _a : codePoint;
}
// node_modules/htmlparser2/node_modules/entities/lib/esm/decode.js
var CharCodes$1;
(function(CharCodes) {
	CharCodes[CharCodes["NUM"] = 35] = "NUM";
	CharCodes[CharCodes["SEMI"] = 59] = "SEMI";
	CharCodes[CharCodes["EQUALS"] = 61] = "EQUALS";
	CharCodes[CharCodes["ZERO"] = 48] = "ZERO";
	CharCodes[CharCodes["NINE"] = 57] = "NINE";
	CharCodes[CharCodes["LOWER_A"] = 97] = "LOWER_A";
	CharCodes[CharCodes["LOWER_F"] = 102] = "LOWER_F";
	CharCodes[CharCodes["LOWER_X"] = 120] = "LOWER_X";
	CharCodes[CharCodes["LOWER_Z"] = 122] = "LOWER_Z";
	CharCodes[CharCodes["UPPER_A"] = 65] = "UPPER_A";
	CharCodes[CharCodes["UPPER_F"] = 70] = "UPPER_F";
	CharCodes[CharCodes["UPPER_Z"] = 90] = "UPPER_Z";
})(CharCodes$1 || (CharCodes$1 = {}));
/** Bit that needs to be set to convert an upper case ASCII character to lower case */
var TO_LOWER_BIT = 32;
var BinTrieFlags;
(function(BinTrieFlags) {
	BinTrieFlags[BinTrieFlags["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
	BinTrieFlags[BinTrieFlags["BRANCH_LENGTH"] = 16256] = "BRANCH_LENGTH";
	BinTrieFlags[BinTrieFlags["JUMP_TABLE"] = 127] = "JUMP_TABLE";
})(BinTrieFlags || (BinTrieFlags = {}));
function isNumber$1(code) {
	return code >= CharCodes$1.ZERO && code <= CharCodes$1.NINE;
}
function isHexadecimalCharacter(code) {
	return code >= CharCodes$1.UPPER_A && code <= CharCodes$1.UPPER_F || code >= CharCodes$1.LOWER_A && code <= CharCodes$1.LOWER_F;
}
function isAsciiAlphaNumeric(code) {
	return code >= CharCodes$1.UPPER_A && code <= CharCodes$1.UPPER_Z || code >= CharCodes$1.LOWER_A && code <= CharCodes$1.LOWER_Z || isNumber$1(code);
}
/**
* Checks if the given character is a valid end character for an entity in an attribute.
*
* Attribute values that aren't terminated properly aren't parsed, and shouldn't lead to a parser error.
* See the example in https://html.spec.whatwg.org/multipage/parsing.html#named-character-reference-state
*/
function isEntityInAttributeInvalidEnd(code) {
	return code === CharCodes$1.EQUALS || isAsciiAlphaNumeric(code);
}
var EntityDecoderState;
(function(EntityDecoderState) {
	EntityDecoderState[EntityDecoderState["EntityStart"] = 0] = "EntityStart";
	EntityDecoderState[EntityDecoderState["NumericStart"] = 1] = "NumericStart";
	EntityDecoderState[EntityDecoderState["NumericDecimal"] = 2] = "NumericDecimal";
	EntityDecoderState[EntityDecoderState["NumericHex"] = 3] = "NumericHex";
	EntityDecoderState[EntityDecoderState["NamedEntity"] = 4] = "NamedEntity";
})(EntityDecoderState || (EntityDecoderState = {}));
var DecodingMode;
(function(DecodingMode) {
	/** Entities in text nodes that can end with any character. */
	DecodingMode[DecodingMode["Legacy"] = 0] = "Legacy";
	/** Only allow entities terminated with a semicolon. */
	DecodingMode[DecodingMode["Strict"] = 1] = "Strict";
	/** Entities in attributes have limitations on ending characters. */
	DecodingMode[DecodingMode["Attribute"] = 2] = "Attribute";
})(DecodingMode || (DecodingMode = {}));
/**
* Token decoder with support of writing partial entities.
*/
var EntityDecoder = class {
	constructor(decodeTree, emitCodePoint, errors) {
		this.decodeTree = decodeTree;
		this.emitCodePoint = emitCodePoint;
		this.errors = errors;
		/** The current state of the decoder. */
		this.state = EntityDecoderState.EntityStart;
		/** Characters that were consumed while parsing an entity. */
		this.consumed = 1;
		/**
		* The result of the entity.
		*
		* Either the result index of a numeric entity, or the codepoint of a
		* numeric entity.
		*/
		this.result = 0;
		/** The current index in the decode tree. */
		this.treeIndex = 0;
		/** The number of characters that were consumed in excess. */
		this.excess = 1;
		/** The mode in which the decoder is operating. */
		this.decodeMode = DecodingMode.Strict;
	}
	/** Resets the instance to make it reusable. */
	startEntity(decodeMode) {
		this.decodeMode = decodeMode;
		this.state = EntityDecoderState.EntityStart;
		this.result = 0;
		this.treeIndex = 0;
		this.excess = 1;
		this.consumed = 1;
	}
	/**
	* Write an entity to the decoder. This can be called multiple times with partial entities.
	* If the entity is incomplete, the decoder will return -1.
	*
	* Mirrors the implementation of `getDecoder`, but with the ability to stop decoding if the
	* entity is incomplete, and resume when the next string is written.
	*
	* @param string The string containing the entity (or a continuation of the entity).
	* @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
	* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	*/
	write(str, offset) {
		switch (this.state) {
			case EntityDecoderState.EntityStart:
				if (str.charCodeAt(offset) === CharCodes$1.NUM) {
					this.state = EntityDecoderState.NumericStart;
					this.consumed += 1;
					return this.stateNumericStart(str, offset + 1);
				}
				this.state = EntityDecoderState.NamedEntity;
				return this.stateNamedEntity(str, offset);
			case EntityDecoderState.NumericStart: return this.stateNumericStart(str, offset);
			case EntityDecoderState.NumericDecimal: return this.stateNumericDecimal(str, offset);
			case EntityDecoderState.NumericHex: return this.stateNumericHex(str, offset);
			case EntityDecoderState.NamedEntity: return this.stateNamedEntity(str, offset);
		}
	}
	/**
	* Switches between the numeric decimal and hexadecimal states.
	*
	* Equivalent to the `Numeric character reference state` in the HTML spec.
	*
	* @param str The string containing the entity (or a continuation of the entity).
	* @param offset The current offset.
	* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	*/
	stateNumericStart(str, offset) {
		if (offset >= str.length) return -1;
		if ((str.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes$1.LOWER_X) {
			this.state = EntityDecoderState.NumericHex;
			this.consumed += 1;
			return this.stateNumericHex(str, offset + 1);
		}
		this.state = EntityDecoderState.NumericDecimal;
		return this.stateNumericDecimal(str, offset);
	}
	addToNumericResult(str, start, end, base) {
		if (start !== end) {
			const digitCount = end - start;
			this.result = this.result * Math.pow(base, digitCount) + parseInt(str.substr(start, digitCount), base);
			this.consumed += digitCount;
		}
	}
	/**
	* Parses a hexadecimal numeric entity.
	*
	* Equivalent to the `Hexademical character reference state` in the HTML spec.
	*
	* @param str The string containing the entity (or a continuation of the entity).
	* @param offset The current offset.
	* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	*/
	stateNumericHex(str, offset) {
		const startIdx = offset;
		while (offset < str.length) {
			const char = str.charCodeAt(offset);
			if (isNumber$1(char) || isHexadecimalCharacter(char)) offset += 1;
			else {
				this.addToNumericResult(str, startIdx, offset, 16);
				return this.emitNumericEntity(char, 3);
			}
		}
		this.addToNumericResult(str, startIdx, offset, 16);
		return -1;
	}
	/**
	* Parses a decimal numeric entity.
	*
	* Equivalent to the `Decimal character reference state` in the HTML spec.
	*
	* @param str The string containing the entity (or a continuation of the entity).
	* @param offset The current offset.
	* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	*/
	stateNumericDecimal(str, offset) {
		const startIdx = offset;
		while (offset < str.length) {
			const char = str.charCodeAt(offset);
			if (isNumber$1(char)) offset += 1;
			else {
				this.addToNumericResult(str, startIdx, offset, 10);
				return this.emitNumericEntity(char, 2);
			}
		}
		this.addToNumericResult(str, startIdx, offset, 10);
		return -1;
	}
	/**
	* Validate and emit a numeric entity.
	*
	* Implements the logic from the `Hexademical character reference start
	* state` and `Numeric character reference end state` in the HTML spec.
	*
	* @param lastCp The last code point of the entity. Used to see if the
	*               entity was terminated with a semicolon.
	* @param expectedLength The minimum number of characters that should be
	*                       consumed. Used to validate that at least one digit
	*                       was consumed.
	* @returns The number of characters that were consumed.
	*/
	emitNumericEntity(lastCp, expectedLength) {
		var _a;
		if (this.consumed <= expectedLength) {
			(_a = this.errors) === null || _a === void 0 || _a.absenceOfDigitsInNumericCharacterReference(this.consumed);
			return 0;
		}
		if (lastCp === CharCodes$1.SEMI) this.consumed += 1;
		else if (this.decodeMode === DecodingMode.Strict) return 0;
		this.emitCodePoint(replaceCodePoint(this.result), this.consumed);
		if (this.errors) {
			if (lastCp !== CharCodes$1.SEMI) this.errors.missingSemicolonAfterCharacterReference();
			this.errors.validateNumericCharacterReference(this.result);
		}
		return this.consumed;
	}
	/**
	* Parses a named entity.
	*
	* Equivalent to the `Named character reference state` in the HTML spec.
	*
	* @param str The string containing the entity (or a continuation of the entity).
	* @param offset The current offset.
	* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
	*/
	stateNamedEntity(str, offset) {
		const { decodeTree } = this;
		let current = decodeTree[this.treeIndex];
		let valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
		for (; offset < str.length; offset++, this.excess++) {
			const char = str.charCodeAt(offset);
			this.treeIndex = determineBranch(decodeTree, current, this.treeIndex + Math.max(1, valueLength), char);
			if (this.treeIndex < 0) return this.result === 0 || this.decodeMode === DecodingMode.Attribute && (valueLength === 0 || isEntityInAttributeInvalidEnd(char)) ? 0 : this.emitNotTerminatedNamedEntity();
			current = decodeTree[this.treeIndex];
			valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
			if (valueLength !== 0) {
				if (char === CharCodes$1.SEMI) return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
				if (this.decodeMode !== DecodingMode.Strict) {
					this.result = this.treeIndex;
					this.consumed += this.excess;
					this.excess = 0;
				}
			}
		}
		return -1;
	}
	/**
	* Emit a named entity that was not terminated with a semicolon.
	*
	* @returns The number of characters consumed.
	*/
	emitNotTerminatedNamedEntity() {
		var _a;
		const { result, decodeTree } = this;
		const valueLength = (decodeTree[result] & BinTrieFlags.VALUE_LENGTH) >> 14;
		this.emitNamedEntityData(result, valueLength, this.consumed);
		(_a = this.errors) === null || _a === void 0 || _a.missingSemicolonAfterCharacterReference();
		return this.consumed;
	}
	/**
	* Emit a named entity.
	*
	* @param result The index of the entity in the decode tree.
	* @param valueLength The number of bytes in the entity.
	* @param consumed The number of characters consumed.
	*
	* @returns The number of characters consumed.
	*/
	emitNamedEntityData(result, valueLength, consumed) {
		const { decodeTree } = this;
		this.emitCodePoint(valueLength === 1 ? decodeTree[result] & ~BinTrieFlags.VALUE_LENGTH : decodeTree[result + 1], consumed);
		if (valueLength === 3) this.emitCodePoint(decodeTree[result + 2], consumed);
		return consumed;
	}
	/**
	* Signal to the parser that the end of the input was reached.
	*
	* Remaining data will be emitted and relevant errors will be produced.
	*
	* @returns The number of characters consumed.
	*/
	end() {
		var _a;
		switch (this.state) {
			case EntityDecoderState.NamedEntity: return this.result !== 0 && (this.decodeMode !== DecodingMode.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
			case EntityDecoderState.NumericDecimal: return this.emitNumericEntity(0, 2);
			case EntityDecoderState.NumericHex: return this.emitNumericEntity(0, 3);
			case EntityDecoderState.NumericStart:
				(_a = this.errors) === null || _a === void 0 || _a.absenceOfDigitsInNumericCharacterReference(this.consumed);
				return 0;
			case EntityDecoderState.EntityStart: return 0;
		}
	}
};
/**
* Creates a function that decodes entities in a string.
*
* @param decodeTree The decode tree.
* @returns A function that decodes entities in a string.
*/
function getDecoder(decodeTree) {
	let ret = "";
	const decoder = new EntityDecoder(decodeTree, (str) => ret += fromCodePoint(str));
	return function decodeWithTrie(str, decodeMode) {
		let lastIndex = 0;
		let offset = 0;
		while ((offset = str.indexOf("&", offset)) >= 0) {
			ret += str.slice(lastIndex, offset);
			decoder.startEntity(decodeMode);
			const len = decoder.write(str, offset + 1);
			if (len < 0) {
				lastIndex = offset + decoder.end();
				break;
			}
			lastIndex = offset + len;
			offset = len === 0 ? lastIndex + 1 : lastIndex;
		}
		const result = ret + str.slice(lastIndex);
		ret = "";
		return result;
	};
}
/**
* Determines the branch of the current node that is taken given the current
* character. This function is used to traverse the trie.
*
* @param decodeTree The trie.
* @param current The current node.
* @param nodeIdx The index right after the current node and its value.
* @param char The current character.
* @returns The index of the next node, or -1 if no branch is taken.
*/
function determineBranch(decodeTree, current, nodeIdx, char) {
	const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
	const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
	if (branchCount === 0) return jumpOffset !== 0 && char === jumpOffset ? nodeIdx : -1;
	if (jumpOffset) {
		const value = char - jumpOffset;
		return value < 0 || value >= branchCount ? -1 : decodeTree[nodeIdx + value] - 1;
	}
	let lo = nodeIdx;
	let hi = lo + branchCount - 1;
	while (lo <= hi) {
		const mid = lo + hi >>> 1;
		const midVal = decodeTree[mid];
		if (midVal < char) lo = mid + 1;
		else if (midVal > char) hi = mid - 1;
		else return decodeTree[mid + branchCount];
	}
	return -1;
}
getDecoder(decode_data_html_default);
getDecoder(decode_data_xml_default);
// node_modules/htmlparser2/lib/esm/Tokenizer.js
var CharCodes;
(function(CharCodes) {
	CharCodes[CharCodes["Tab"] = 9] = "Tab";
	CharCodes[CharCodes["NewLine"] = 10] = "NewLine";
	CharCodes[CharCodes["FormFeed"] = 12] = "FormFeed";
	CharCodes[CharCodes["CarriageReturn"] = 13] = "CarriageReturn";
	CharCodes[CharCodes["Space"] = 32] = "Space";
	CharCodes[CharCodes["ExclamationMark"] = 33] = "ExclamationMark";
	CharCodes[CharCodes["Number"] = 35] = "Number";
	CharCodes[CharCodes["Amp"] = 38] = "Amp";
	CharCodes[CharCodes["SingleQuote"] = 39] = "SingleQuote";
	CharCodes[CharCodes["DoubleQuote"] = 34] = "DoubleQuote";
	CharCodes[CharCodes["Dash"] = 45] = "Dash";
	CharCodes[CharCodes["Slash"] = 47] = "Slash";
	CharCodes[CharCodes["Zero"] = 48] = "Zero";
	CharCodes[CharCodes["Nine"] = 57] = "Nine";
	CharCodes[CharCodes["Semi"] = 59] = "Semi";
	CharCodes[CharCodes["Lt"] = 60] = "Lt";
	CharCodes[CharCodes["Eq"] = 61] = "Eq";
	CharCodes[CharCodes["Gt"] = 62] = "Gt";
	CharCodes[CharCodes["Questionmark"] = 63] = "Questionmark";
	CharCodes[CharCodes["UpperA"] = 65] = "UpperA";
	CharCodes[CharCodes["LowerA"] = 97] = "LowerA";
	CharCodes[CharCodes["UpperF"] = 70] = "UpperF";
	CharCodes[CharCodes["LowerF"] = 102] = "LowerF";
	CharCodes[CharCodes["UpperZ"] = 90] = "UpperZ";
	CharCodes[CharCodes["LowerZ"] = 122] = "LowerZ";
	CharCodes[CharCodes["LowerX"] = 120] = "LowerX";
	CharCodes[CharCodes["OpeningSquareBracket"] = 91] = "OpeningSquareBracket";
})(CharCodes || (CharCodes = {}));
/** All the states the tokenizer can be in. */
var State;
(function(State) {
	State[State["Text"] = 1] = "Text";
	State[State["BeforeTagName"] = 2] = "BeforeTagName";
	State[State["InTagName"] = 3] = "InTagName";
	State[State["InSelfClosingTag"] = 4] = "InSelfClosingTag";
	State[State["BeforeClosingTagName"] = 5] = "BeforeClosingTagName";
	State[State["InClosingTagName"] = 6] = "InClosingTagName";
	State[State["AfterClosingTagName"] = 7] = "AfterClosingTagName";
	State[State["BeforeAttributeName"] = 8] = "BeforeAttributeName";
	State[State["InAttributeName"] = 9] = "InAttributeName";
	State[State["AfterAttributeName"] = 10] = "AfterAttributeName";
	State[State["BeforeAttributeValue"] = 11] = "BeforeAttributeValue";
	State[State["InAttributeValueDq"] = 12] = "InAttributeValueDq";
	State[State["InAttributeValueSq"] = 13] = "InAttributeValueSq";
	State[State["InAttributeValueNq"] = 14] = "InAttributeValueNq";
	State[State["BeforeDeclaration"] = 15] = "BeforeDeclaration";
	State[State["InDeclaration"] = 16] = "InDeclaration";
	State[State["InProcessingInstruction"] = 17] = "InProcessingInstruction";
	State[State["BeforeComment"] = 18] = "BeforeComment";
	State[State["CDATASequence"] = 19] = "CDATASequence";
	State[State["InSpecialComment"] = 20] = "InSpecialComment";
	State[State["InCommentLike"] = 21] = "InCommentLike";
	State[State["BeforeSpecialS"] = 22] = "BeforeSpecialS";
	State[State["SpecialStartSequence"] = 23] = "SpecialStartSequence";
	State[State["InSpecialTag"] = 24] = "InSpecialTag";
	State[State["BeforeEntity"] = 25] = "BeforeEntity";
	State[State["BeforeNumericEntity"] = 26] = "BeforeNumericEntity";
	State[State["InNamedEntity"] = 27] = "InNamedEntity";
	State[State["InNumericEntity"] = 28] = "InNumericEntity";
	State[State["InHexEntity"] = 29] = "InHexEntity";
})(State || (State = {}));
function isWhitespace(c) {
	return c === CharCodes.Space || c === CharCodes.NewLine || c === CharCodes.Tab || c === CharCodes.FormFeed || c === CharCodes.CarriageReturn;
}
function isEndOfTagSection(c) {
	return c === CharCodes.Slash || c === CharCodes.Gt || isWhitespace(c);
}
function isNumber(c) {
	return c >= CharCodes.Zero && c <= CharCodes.Nine;
}
function isASCIIAlpha(c) {
	return c >= CharCodes.LowerA && c <= CharCodes.LowerZ || c >= CharCodes.UpperA && c <= CharCodes.UpperZ;
}
function isHexDigit(c) {
	return c >= CharCodes.UpperA && c <= CharCodes.UpperF || c >= CharCodes.LowerA && c <= CharCodes.LowerF;
}
var QuoteType;
(function(QuoteType) {
	QuoteType[QuoteType["NoValue"] = 0] = "NoValue";
	QuoteType[QuoteType["Unquoted"] = 1] = "Unquoted";
	QuoteType[QuoteType["Single"] = 2] = "Single";
	QuoteType[QuoteType["Double"] = 3] = "Double";
})(QuoteType || (QuoteType = {}));
/**
* Sequences used to match longer strings.
*
* We don't have `Script`, `Style`, or `Title` here. Instead, we re-use the *End
* sequences with an increased offset.
*/
var Sequences = {
	Cdata: new Uint8Array([
		67,
		68,
		65,
		84,
		65,
		91
	]),
	CdataEnd: new Uint8Array([
		93,
		93,
		62
	]),
	CommentEnd: new Uint8Array([
		45,
		45,
		62
	]),
	ScriptEnd: new Uint8Array([
		60,
		47,
		115,
		99,
		114,
		105,
		112,
		116
	]),
	StyleEnd: new Uint8Array([
		60,
		47,
		115,
		116,
		121,
		108,
		101
	]),
	TitleEnd: new Uint8Array([
		60,
		47,
		116,
		105,
		116,
		108,
		101
	])
};
var Tokenizer = class {
	constructor({ xmlMode = false, decodeEntities = true }, cbs) {
		this.cbs = cbs;
		/** The current state the tokenizer is in. */
		this.state = State.Text;
		/** The read buffer. */
		this.buffer = "";
		/** The beginning of the section that is currently being read. */
		this.sectionStart = 0;
		/** The index within the buffer that we are currently looking at. */
		this.index = 0;
		/** Some behavior, eg. when decoding entities, is done while we are in another state. This keeps track of the other state type. */
		this.baseState = State.Text;
		/** For special parsing behavior inside of script and style tags. */
		this.isSpecial = false;
		/** Indicates whether the tokenizer has been paused. */
		this.running = true;
		/** The offset of the current buffer. */
		this.offset = 0;
		this.currentSequence = void 0;
		this.sequenceIndex = 0;
		this.trieIndex = 0;
		this.trieCurrent = 0;
		/** For named entities, the index of the value. For numeric entities, the code point. */
		this.entityResult = 0;
		this.entityExcess = 0;
		this.xmlMode = xmlMode;
		this.decodeEntities = decodeEntities;
		this.entityTrie = xmlMode ? decode_data_xml_default : decode_data_html_default;
	}
	reset() {
		this.state = State.Text;
		this.buffer = "";
		this.sectionStart = 0;
		this.index = 0;
		this.baseState = State.Text;
		this.currentSequence = void 0;
		this.running = true;
		this.offset = 0;
	}
	write(chunk) {
		this.offset += this.buffer.length;
		this.buffer = chunk;
		this.parse();
	}
	end() {
		if (this.running) this.finish();
	}
	pause() {
		this.running = false;
	}
	resume() {
		this.running = true;
		if (this.index < this.buffer.length + this.offset) this.parse();
	}
	/**
	* The current index within all of the written data.
	*/
	getIndex() {
		return this.index;
	}
	/**
	* The start of the current section.
	*/
	getSectionStart() {
		return this.sectionStart;
	}
	stateText(c) {
		if (c === CharCodes.Lt || !this.decodeEntities && this.fastForwardTo(CharCodes.Lt)) {
			if (this.index > this.sectionStart) this.cbs.ontext(this.sectionStart, this.index);
			this.state = State.BeforeTagName;
			this.sectionStart = this.index;
		} else if (this.decodeEntities && c === CharCodes.Amp) this.state = State.BeforeEntity;
	}
	stateSpecialStartSequence(c) {
		const isEnd = this.sequenceIndex === this.currentSequence.length;
		if (!(isEnd ? isEndOfTagSection(c) : (c | 32) === this.currentSequence[this.sequenceIndex])) this.isSpecial = false;
		else if (!isEnd) {
			this.sequenceIndex++;
			return;
		}
		this.sequenceIndex = 0;
		this.state = State.InTagName;
		this.stateInTagName(c);
	}
	/** Look for an end tag. For <title> tags, also decode entities. */
	stateInSpecialTag(c) {
		if (this.sequenceIndex === this.currentSequence.length) {
			if (c === CharCodes.Gt || isWhitespace(c)) {
				const endOfText = this.index - this.currentSequence.length;
				if (this.sectionStart < endOfText) {
					const actualIndex = this.index;
					this.index = endOfText;
					this.cbs.ontext(this.sectionStart, endOfText);
					this.index = actualIndex;
				}
				this.isSpecial = false;
				this.sectionStart = endOfText + 2;
				this.stateInClosingTagName(c);
				return;
			}
			this.sequenceIndex = 0;
		}
		if ((c | 32) === this.currentSequence[this.sequenceIndex]) this.sequenceIndex += 1;
		else if (this.sequenceIndex === 0) {
			if (this.currentSequence === Sequences.TitleEnd) {
				if (this.decodeEntities && c === CharCodes.Amp) this.state = State.BeforeEntity;
			} else if (this.fastForwardTo(CharCodes.Lt)) this.sequenceIndex = 1;
		} else this.sequenceIndex = Number(c === CharCodes.Lt);
	}
	stateCDATASequence(c) {
		if (c === Sequences.Cdata[this.sequenceIndex]) {
			if (++this.sequenceIndex === Sequences.Cdata.length) {
				this.state = State.InCommentLike;
				this.currentSequence = Sequences.CdataEnd;
				this.sequenceIndex = 0;
				this.sectionStart = this.index + 1;
			}
		} else {
			this.sequenceIndex = 0;
			this.state = State.InDeclaration;
			this.stateInDeclaration(c);
		}
	}
	/**
	* When we wait for one specific character, we can speed things up
	* by skipping through the buffer until we find it.
	*
	* @returns Whether the character was found.
	*/
	fastForwardTo(c) {
		while (++this.index < this.buffer.length + this.offset) if (this.buffer.charCodeAt(this.index - this.offset) === c) return true;
		this.index = this.buffer.length + this.offset - 1;
		return false;
	}
	/**
	* Comments and CDATA end with `-->` and `]]>`.
	*
	* Their common qualities are:
	* - Their end sequences have a distinct character they start with.
	* - That character is then repeated, so we have to check multiple repeats.
	* - All characters but the start character of the sequence can be skipped.
	*/
	stateInCommentLike(c) {
		if (c === this.currentSequence[this.sequenceIndex]) {
			if (++this.sequenceIndex === this.currentSequence.length) {
				if (this.currentSequence === Sequences.CdataEnd) this.cbs.oncdata(this.sectionStart, this.index, 2);
				else this.cbs.oncomment(this.sectionStart, this.index, 2);
				this.sequenceIndex = 0;
				this.sectionStart = this.index + 1;
				this.state = State.Text;
			}
		} else if (this.sequenceIndex === 0) {
			if (this.fastForwardTo(this.currentSequence[0])) this.sequenceIndex = 1;
		} else if (c !== this.currentSequence[this.sequenceIndex - 1]) this.sequenceIndex = 0;
	}
	/**
	* HTML only allows ASCII alpha characters (a-z and A-Z) at the beginning of a tag name.
	*
	* XML allows a lot more characters here (@see https://www.w3.org/TR/REC-xml/#NT-NameStartChar).
	* We allow anything that wouldn't end the tag.
	*/
	isTagStartChar(c) {
		return this.xmlMode ? !isEndOfTagSection(c) : isASCIIAlpha(c);
	}
	startSpecial(sequence, offset) {
		this.isSpecial = true;
		this.currentSequence = sequence;
		this.sequenceIndex = offset;
		this.state = State.SpecialStartSequence;
	}
	stateBeforeTagName(c) {
		if (c === CharCodes.ExclamationMark) {
			this.state = State.BeforeDeclaration;
			this.sectionStart = this.index + 1;
		} else if (c === CharCodes.Questionmark) {
			this.state = State.InProcessingInstruction;
			this.sectionStart = this.index + 1;
		} else if (this.isTagStartChar(c)) {
			const lower = c | 32;
			this.sectionStart = this.index;
			if (!this.xmlMode && lower === Sequences.TitleEnd[2]) this.startSpecial(Sequences.TitleEnd, 3);
			else this.state = !this.xmlMode && lower === Sequences.ScriptEnd[2] ? State.BeforeSpecialS : State.InTagName;
		} else if (c === CharCodes.Slash) this.state = State.BeforeClosingTagName;
		else {
			this.state = State.Text;
			this.stateText(c);
		}
	}
	stateInTagName(c) {
		if (isEndOfTagSection(c)) {
			this.cbs.onopentagname(this.sectionStart, this.index);
			this.sectionStart = -1;
			this.state = State.BeforeAttributeName;
			this.stateBeforeAttributeName(c);
		}
	}
	stateBeforeClosingTagName(c) {
		if (isWhitespace(c)) {} else if (c === CharCodes.Gt) this.state = State.Text;
		else {
			this.state = this.isTagStartChar(c) ? State.InClosingTagName : State.InSpecialComment;
			this.sectionStart = this.index;
		}
	}
	stateInClosingTagName(c) {
		if (c === CharCodes.Gt || isWhitespace(c)) {
			this.cbs.onclosetag(this.sectionStart, this.index);
			this.sectionStart = -1;
			this.state = State.AfterClosingTagName;
			this.stateAfterClosingTagName(c);
		}
	}
	stateAfterClosingTagName(c) {
		if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
			this.state = State.Text;
			this.baseState = State.Text;
			this.sectionStart = this.index + 1;
		}
	}
	stateBeforeAttributeName(c) {
		if (c === CharCodes.Gt) {
			this.cbs.onopentagend(this.index);
			if (this.isSpecial) {
				this.state = State.InSpecialTag;
				this.sequenceIndex = 0;
			} else this.state = State.Text;
			this.baseState = this.state;
			this.sectionStart = this.index + 1;
		} else if (c === CharCodes.Slash) this.state = State.InSelfClosingTag;
		else if (!isWhitespace(c)) {
			this.state = State.InAttributeName;
			this.sectionStart = this.index;
		}
	}
	stateInSelfClosingTag(c) {
		if (c === CharCodes.Gt) {
			this.cbs.onselfclosingtag(this.index);
			this.state = State.Text;
			this.baseState = State.Text;
			this.sectionStart = this.index + 1;
			this.isSpecial = false;
		} else if (!isWhitespace(c)) {
			this.state = State.BeforeAttributeName;
			this.stateBeforeAttributeName(c);
		}
	}
	stateInAttributeName(c) {
		if (c === CharCodes.Eq || isEndOfTagSection(c)) {
			this.cbs.onattribname(this.sectionStart, this.index);
			this.sectionStart = -1;
			this.state = State.AfterAttributeName;
			this.stateAfterAttributeName(c);
		}
	}
	stateAfterAttributeName(c) {
		if (c === CharCodes.Eq) this.state = State.BeforeAttributeValue;
		else if (c === CharCodes.Slash || c === CharCodes.Gt) {
			this.cbs.onattribend(QuoteType.NoValue, this.index);
			this.state = State.BeforeAttributeName;
			this.stateBeforeAttributeName(c);
		} else if (!isWhitespace(c)) {
			this.cbs.onattribend(QuoteType.NoValue, this.index);
			this.state = State.InAttributeName;
			this.sectionStart = this.index;
		}
	}
	stateBeforeAttributeValue(c) {
		if (c === CharCodes.DoubleQuote) {
			this.state = State.InAttributeValueDq;
			this.sectionStart = this.index + 1;
		} else if (c === CharCodes.SingleQuote) {
			this.state = State.InAttributeValueSq;
			this.sectionStart = this.index + 1;
		} else if (!isWhitespace(c)) {
			this.sectionStart = this.index;
			this.state = State.InAttributeValueNq;
			this.stateInAttributeValueNoQuotes(c);
		}
	}
	handleInAttributeValue(c, quote) {
		if (c === quote || !this.decodeEntities && this.fastForwardTo(quote)) {
			this.cbs.onattribdata(this.sectionStart, this.index);
			this.sectionStart = -1;
			this.cbs.onattribend(quote === CharCodes.DoubleQuote ? QuoteType.Double : QuoteType.Single, this.index);
			this.state = State.BeforeAttributeName;
		} else if (this.decodeEntities && c === CharCodes.Amp) {
			this.baseState = this.state;
			this.state = State.BeforeEntity;
		}
	}
	stateInAttributeValueDoubleQuotes(c) {
		this.handleInAttributeValue(c, CharCodes.DoubleQuote);
	}
	stateInAttributeValueSingleQuotes(c) {
		this.handleInAttributeValue(c, CharCodes.SingleQuote);
	}
	stateInAttributeValueNoQuotes(c) {
		if (isWhitespace(c) || c === CharCodes.Gt) {
			this.cbs.onattribdata(this.sectionStart, this.index);
			this.sectionStart = -1;
			this.cbs.onattribend(QuoteType.Unquoted, this.index);
			this.state = State.BeforeAttributeName;
			this.stateBeforeAttributeName(c);
		} else if (this.decodeEntities && c === CharCodes.Amp) {
			this.baseState = this.state;
			this.state = State.BeforeEntity;
		}
	}
	stateBeforeDeclaration(c) {
		if (c === CharCodes.OpeningSquareBracket) {
			this.state = State.CDATASequence;
			this.sequenceIndex = 0;
		} else this.state = c === CharCodes.Dash ? State.BeforeComment : State.InDeclaration;
	}
	stateInDeclaration(c) {
		if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
			this.cbs.ondeclaration(this.sectionStart, this.index);
			this.state = State.Text;
			this.sectionStart = this.index + 1;
		}
	}
	stateInProcessingInstruction(c) {
		if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
			this.cbs.onprocessinginstruction(this.sectionStart, this.index);
			this.state = State.Text;
			this.sectionStart = this.index + 1;
		}
	}
	stateBeforeComment(c) {
		if (c === CharCodes.Dash) {
			this.state = State.InCommentLike;
			this.currentSequence = Sequences.CommentEnd;
			this.sequenceIndex = 2;
			this.sectionStart = this.index + 1;
		} else this.state = State.InDeclaration;
	}
	stateInSpecialComment(c) {
		if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
			this.cbs.oncomment(this.sectionStart, this.index, 0);
			this.state = State.Text;
			this.sectionStart = this.index + 1;
		}
	}
	stateBeforeSpecialS(c) {
		const lower = c | 32;
		if (lower === Sequences.ScriptEnd[3]) this.startSpecial(Sequences.ScriptEnd, 4);
		else if (lower === Sequences.StyleEnd[3]) this.startSpecial(Sequences.StyleEnd, 4);
		else {
			this.state = State.InTagName;
			this.stateInTagName(c);
		}
	}
	stateBeforeEntity(c) {
		this.entityExcess = 1;
		this.entityResult = 0;
		if (c === CharCodes.Number) this.state = State.BeforeNumericEntity;
		else if (c === CharCodes.Amp) {} else {
			this.trieIndex = 0;
			this.trieCurrent = this.entityTrie[0];
			this.state = State.InNamedEntity;
			this.stateInNamedEntity(c);
		}
	}
	stateInNamedEntity(c) {
		this.entityExcess += 1;
		this.trieIndex = determineBranch(this.entityTrie, this.trieCurrent, this.trieIndex + 1, c);
		if (this.trieIndex < 0) {
			this.emitNamedEntity();
			this.index--;
			return;
		}
		this.trieCurrent = this.entityTrie[this.trieIndex];
		const masked = this.trieCurrent & BinTrieFlags.VALUE_LENGTH;
		if (masked) {
			const valueLength = (masked >> 14) - 1;
			if (!this.allowLegacyEntity() && c !== CharCodes.Semi) this.trieIndex += valueLength;
			else {
				const entityStart = this.index - this.entityExcess + 1;
				if (entityStart > this.sectionStart) this.emitPartial(this.sectionStart, entityStart);
				this.entityResult = this.trieIndex;
				this.trieIndex += valueLength;
				this.entityExcess = 0;
				this.sectionStart = this.index + 1;
				if (valueLength === 0) this.emitNamedEntity();
			}
		}
	}
	emitNamedEntity() {
		this.state = this.baseState;
		if (this.entityResult === 0) return;
		switch ((this.entityTrie[this.entityResult] & BinTrieFlags.VALUE_LENGTH) >> 14) {
			case 1:
				this.emitCodePoint(this.entityTrie[this.entityResult] & ~BinTrieFlags.VALUE_LENGTH);
				break;
			case 2:
				this.emitCodePoint(this.entityTrie[this.entityResult + 1]);
				break;
			case 3:
				this.emitCodePoint(this.entityTrie[this.entityResult + 1]);
				this.emitCodePoint(this.entityTrie[this.entityResult + 2]);
		}
	}
	stateBeforeNumericEntity(c) {
		if ((c | 32) === CharCodes.LowerX) {
			this.entityExcess++;
			this.state = State.InHexEntity;
		} else {
			this.state = State.InNumericEntity;
			this.stateInNumericEntity(c);
		}
	}
	emitNumericEntity(strict) {
		const entityStart = this.index - this.entityExcess - 1;
		if (entityStart + 2 + Number(this.state === State.InHexEntity) !== this.index) {
			if (entityStart > this.sectionStart) this.emitPartial(this.sectionStart, entityStart);
			this.sectionStart = this.index + Number(strict);
			this.emitCodePoint(replaceCodePoint(this.entityResult));
		}
		this.state = this.baseState;
	}
	stateInNumericEntity(c) {
		if (c === CharCodes.Semi) this.emitNumericEntity(true);
		else if (isNumber(c)) {
			this.entityResult = this.entityResult * 10 + (c - CharCodes.Zero);
			this.entityExcess++;
		} else {
			if (this.allowLegacyEntity()) this.emitNumericEntity(false);
			else this.state = this.baseState;
			this.index--;
		}
	}
	stateInHexEntity(c) {
		if (c === CharCodes.Semi) this.emitNumericEntity(true);
		else if (isNumber(c)) {
			this.entityResult = this.entityResult * 16 + (c - CharCodes.Zero);
			this.entityExcess++;
		} else if (isHexDigit(c)) {
			this.entityResult = this.entityResult * 16 + ((c | 32) - CharCodes.LowerA + 10);
			this.entityExcess++;
		} else {
			if (this.allowLegacyEntity()) this.emitNumericEntity(false);
			else this.state = this.baseState;
			this.index--;
		}
	}
	allowLegacyEntity() {
		return !this.xmlMode && (this.baseState === State.Text || this.baseState === State.InSpecialTag);
	}
	/**
	* Remove data that has already been consumed from the buffer.
	*/
	cleanup() {
		if (this.running && this.sectionStart !== this.index) {
			if (this.state === State.Text || this.state === State.InSpecialTag && this.sequenceIndex === 0) {
				this.cbs.ontext(this.sectionStart, this.index);
				this.sectionStart = this.index;
			} else if (this.state === State.InAttributeValueDq || this.state === State.InAttributeValueSq || this.state === State.InAttributeValueNq) {
				this.cbs.onattribdata(this.sectionStart, this.index);
				this.sectionStart = this.index;
			}
		}
	}
	shouldContinue() {
		return this.index < this.buffer.length + this.offset && this.running;
	}
	/**
	* Iterates through the buffer, calling the function corresponding to the current state.
	*
	* States that are more likely to be hit are higher up, as a performance improvement.
	*/
	parse() {
		while (this.shouldContinue()) {
			const c = this.buffer.charCodeAt(this.index - this.offset);
			switch (this.state) {
				case State.Text:
					this.stateText(c);
					break;
				case State.SpecialStartSequence:
					this.stateSpecialStartSequence(c);
					break;
				case State.InSpecialTag:
					this.stateInSpecialTag(c);
					break;
				case State.CDATASequence:
					this.stateCDATASequence(c);
					break;
				case State.InAttributeValueDq:
					this.stateInAttributeValueDoubleQuotes(c);
					break;
				case State.InAttributeName:
					this.stateInAttributeName(c);
					break;
				case State.InCommentLike:
					this.stateInCommentLike(c);
					break;
				case State.InSpecialComment:
					this.stateInSpecialComment(c);
					break;
				case State.BeforeAttributeName:
					this.stateBeforeAttributeName(c);
					break;
				case State.InTagName:
					this.stateInTagName(c);
					break;
				case State.InClosingTagName:
					this.stateInClosingTagName(c);
					break;
				case State.BeforeTagName:
					this.stateBeforeTagName(c);
					break;
				case State.AfterAttributeName:
					this.stateAfterAttributeName(c);
					break;
				case State.InAttributeValueSq:
					this.stateInAttributeValueSingleQuotes(c);
					break;
				case State.BeforeAttributeValue:
					this.stateBeforeAttributeValue(c);
					break;
				case State.BeforeClosingTagName:
					this.stateBeforeClosingTagName(c);
					break;
				case State.AfterClosingTagName:
					this.stateAfterClosingTagName(c);
					break;
				case State.BeforeSpecialS:
					this.stateBeforeSpecialS(c);
					break;
				case State.InAttributeValueNq:
					this.stateInAttributeValueNoQuotes(c);
					break;
				case State.InSelfClosingTag:
					this.stateInSelfClosingTag(c);
					break;
				case State.InDeclaration:
					this.stateInDeclaration(c);
					break;
				case State.BeforeDeclaration:
					this.stateBeforeDeclaration(c);
					break;
				case State.BeforeComment:
					this.stateBeforeComment(c);
					break;
				case State.InProcessingInstruction:
					this.stateInProcessingInstruction(c);
					break;
				case State.InNamedEntity:
					this.stateInNamedEntity(c);
					break;
				case State.BeforeEntity:
					this.stateBeforeEntity(c);
					break;
				case State.InHexEntity:
					this.stateInHexEntity(c);
					break;
				case State.InNumericEntity:
					this.stateInNumericEntity(c);
					break;
				default: this.stateBeforeNumericEntity(c);
			}
			this.index++;
		}
		this.cleanup();
	}
	finish() {
		if (this.state === State.InNamedEntity) this.emitNamedEntity();
		if (this.sectionStart < this.index) this.handleTrailingData();
		this.cbs.onend();
	}
	/** Handle any trailing data. */
	handleTrailingData() {
		const endIndex = this.buffer.length + this.offset;
		if (this.state === State.InCommentLike) {
			if (this.currentSequence === Sequences.CdataEnd) this.cbs.oncdata(this.sectionStart, endIndex, 0);
			else this.cbs.oncomment(this.sectionStart, endIndex, 0);
		} else if (this.state === State.InNumericEntity && this.allowLegacyEntity()) this.emitNumericEntity(false);
		else if (this.state === State.InHexEntity && this.allowLegacyEntity()) this.emitNumericEntity(false);
		else if (this.state === State.InTagName || this.state === State.BeforeAttributeName || this.state === State.BeforeAttributeValue || this.state === State.AfterAttributeName || this.state === State.InAttributeName || this.state === State.InAttributeValueSq || this.state === State.InAttributeValueDq || this.state === State.InAttributeValueNq || this.state === State.InClosingTagName) {} else this.cbs.ontext(this.sectionStart, endIndex);
	}
	emitPartial(start, endIndex) {
		if (this.baseState !== State.Text && this.baseState !== State.InSpecialTag) this.cbs.onattribdata(start, endIndex);
		else this.cbs.ontext(start, endIndex);
	}
	emitCodePoint(cp) {
		if (this.baseState !== State.Text && this.baseState !== State.InSpecialTag) this.cbs.onattribentity(cp);
		else this.cbs.ontextentity(cp);
	}
};
// node_modules/htmlparser2/lib/esm/Parser.js
var formTags = /* @__PURE__ */ new Set([
	"input",
	"option",
	"optgroup",
	"select",
	"button",
	"datalist",
	"textarea"
]);
var pTag = /* @__PURE__ */ new Set(["p"]);
var tableSectionTags = /* @__PURE__ */ new Set(["thead", "tbody"]);
var ddtTags = /* @__PURE__ */ new Set(["dd", "dt"]);
var rtpTags = /* @__PURE__ */ new Set(["rt", "rp"]);
var openImpliesClose = /* @__PURE__ */ new Map([
	["tr", /* @__PURE__ */ new Set([
		"tr",
		"th",
		"td"
	])],
	["th", /* @__PURE__ */ new Set(["th"])],
	["td", /* @__PURE__ */ new Set([
		"thead",
		"th",
		"td"
	])],
	["body", /* @__PURE__ */ new Set([
		"head",
		"link",
		"script"
	])],
	["li", /* @__PURE__ */ new Set(["li"])],
	["p", pTag],
	["h1", pTag],
	["h2", pTag],
	["h3", pTag],
	["h4", pTag],
	["h5", pTag],
	["h6", pTag],
	["select", formTags],
	["input", formTags],
	["output", formTags],
	["button", formTags],
	["datalist", formTags],
	["textarea", formTags],
	["option", /* @__PURE__ */ new Set(["option"])],
	["optgroup", /* @__PURE__ */ new Set(["optgroup", "option"])],
	["dd", ddtTags],
	["dt", ddtTags],
	["address", pTag],
	["article", pTag],
	["aside", pTag],
	["blockquote", pTag],
	["details", pTag],
	["div", pTag],
	["dl", pTag],
	["fieldset", pTag],
	["figcaption", pTag],
	["figure", pTag],
	["footer", pTag],
	["form", pTag],
	["header", pTag],
	["hr", pTag],
	["main", pTag],
	["nav", pTag],
	["ol", pTag],
	["pre", pTag],
	["section", pTag],
	["table", pTag],
	["ul", pTag],
	["rt", rtpTags],
	["rp", rtpTags],
	["tbody", tableSectionTags],
	["tfoot", tableSectionTags]
]);
var voidElements = /* @__PURE__ */ new Set([
	"area",
	"base",
	"basefont",
	"br",
	"col",
	"command",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"isindex",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
]);
var foreignContextElements = /* @__PURE__ */ new Set(["math", "svg"]);
var htmlIntegrationElements = /* @__PURE__ */ new Set([
	"mi",
	"mo",
	"mn",
	"ms",
	"mtext",
	"annotation-xml",
	"foreignobject",
	"desc",
	"title"
]);
var reNameEnd = /\s|\//;
var Parser = class {
	constructor(cbs, options = {}) {
		var _a, _b, _c, _d, _e;
		this.options = options;
		/** The start index of the last event. */
		this.startIndex = 0;
		/** The end index of the last event. */
		this.endIndex = 0;
		/**
		* Store the start index of the current open tag,
		* so we can update the start index for attributes.
		*/
		this.openTagStart = 0;
		this.tagname = "";
		this.attribname = "";
		this.attribvalue = "";
		this.attribs = null;
		this.stack = [];
		this.foreignContext = [];
		this.buffers = [];
		this.bufferOffset = 0;
		/** The index of the last written buffer. Used when resuming after a `pause()`. */
		this.writeIndex = 0;
		/** Indicates whether the parser has finished running / `.end` has been called. */
		this.ended = false;
		this.cbs = cbs !== null && cbs !== void 0 ? cbs : {};
		this.lowerCaseTagNames = (_a = options.lowerCaseTags) !== null && _a !== void 0 ? _a : !options.xmlMode;
		this.lowerCaseAttributeNames = (_b = options.lowerCaseAttributeNames) !== null && _b !== void 0 ? _b : !options.xmlMode;
		this.tokenizer = new ((_c = options.Tokenizer) !== null && _c !== void 0 ? _c : Tokenizer)(this.options, this);
		(_e = (_d = this.cbs).onparserinit) === null || _e === void 0 || _e.call(_d, this);
	}
	/** @internal */
	ontext(start, endIndex) {
		var _a, _b;
		const data = this.getSlice(start, endIndex);
		this.endIndex = endIndex - 1;
		(_b = (_a = this.cbs).ontext) === null || _b === void 0 || _b.call(_a, data);
		this.startIndex = endIndex;
	}
	/** @internal */
	ontextentity(cp) {
		var _a, _b;
		const index = this.tokenizer.getSectionStart();
		this.endIndex = index - 1;
		(_b = (_a = this.cbs).ontext) === null || _b === void 0 || _b.call(_a, fromCodePoint(cp));
		this.startIndex = index;
	}
	isVoidElement(name) {
		return !this.options.xmlMode && voidElements.has(name);
	}
	/** @internal */
	onopentagname(start, endIndex) {
		this.endIndex = endIndex;
		let name = this.getSlice(start, endIndex);
		if (this.lowerCaseTagNames) name = name.toLowerCase();
		this.emitOpenTag(name);
	}
	emitOpenTag(name) {
		var _a, _b, _c, _d;
		this.openTagStart = this.startIndex;
		this.tagname = name;
		const impliesClose = !this.options.xmlMode && openImpliesClose.get(name);
		if (impliesClose) while (this.stack.length > 0 && impliesClose.has(this.stack[this.stack.length - 1])) {
			const element = this.stack.pop();
			(_b = (_a = this.cbs).onclosetag) === null || _b === void 0 || _b.call(_a, element, true);
		}
		if (!this.isVoidElement(name)) {
			this.stack.push(name);
			if (foreignContextElements.has(name)) this.foreignContext.push(true);
			else if (htmlIntegrationElements.has(name)) this.foreignContext.push(false);
		}
		(_d = (_c = this.cbs).onopentagname) === null || _d === void 0 || _d.call(_c, name);
		if (this.cbs.onopentag) this.attribs = {};
	}
	endOpenTag(isImplied) {
		var _a, _b;
		this.startIndex = this.openTagStart;
		if (this.attribs) {
			(_b = (_a = this.cbs).onopentag) === null || _b === void 0 || _b.call(_a, this.tagname, this.attribs, isImplied);
			this.attribs = null;
		}
		if (this.cbs.onclosetag && this.isVoidElement(this.tagname)) this.cbs.onclosetag(this.tagname, true);
		this.tagname = "";
	}
	/** @internal */
	onopentagend(endIndex) {
		this.endIndex = endIndex;
		this.endOpenTag(false);
		this.startIndex = endIndex + 1;
	}
	/** @internal */
	onclosetag(start, endIndex) {
		var _a, _b, _c, _d, _e, _f;
		this.endIndex = endIndex;
		let name = this.getSlice(start, endIndex);
		if (this.lowerCaseTagNames) name = name.toLowerCase();
		if (foreignContextElements.has(name) || htmlIntegrationElements.has(name)) this.foreignContext.pop();
		if (!this.isVoidElement(name)) {
			const pos = this.stack.lastIndexOf(name);
			if (pos !== -1) {
				if (this.cbs.onclosetag) {
					let count = this.stack.length - pos;
					while (count--) this.cbs.onclosetag(this.stack.pop(), count !== 0);
				} else this.stack.length = pos;
			} else if (!this.options.xmlMode && name === "p") {
				this.emitOpenTag("p");
				this.closeCurrentTag(true);
			}
		} else if (!this.options.xmlMode && name === "br") {
			(_b = (_a = this.cbs).onopentagname) === null || _b === void 0 || _b.call(_a, "br");
			(_d = (_c = this.cbs).onopentag) === null || _d === void 0 || _d.call(_c, "br", {}, true);
			(_f = (_e = this.cbs).onclosetag) === null || _f === void 0 || _f.call(_e, "br", false);
		}
		this.startIndex = endIndex + 1;
	}
	/** @internal */
	onselfclosingtag(endIndex) {
		this.endIndex = endIndex;
		if (this.options.xmlMode || this.options.recognizeSelfClosing || this.foreignContext[this.foreignContext.length - 1]) {
			this.closeCurrentTag(false);
			this.startIndex = endIndex + 1;
		} else this.onopentagend(endIndex);
	}
	closeCurrentTag(isOpenImplied) {
		var _a, _b;
		const name = this.tagname;
		this.endOpenTag(isOpenImplied);
		if (this.stack[this.stack.length - 1] === name) {
			(_b = (_a = this.cbs).onclosetag) === null || _b === void 0 || _b.call(_a, name, !isOpenImplied);
			this.stack.pop();
		}
	}
	/** @internal */
	onattribname(start, endIndex) {
		this.startIndex = start;
		const name = this.getSlice(start, endIndex);
		this.attribname = this.lowerCaseAttributeNames ? name.toLowerCase() : name;
	}
	/** @internal */
	onattribdata(start, endIndex) {
		this.attribvalue += this.getSlice(start, endIndex);
	}
	/** @internal */
	onattribentity(cp) {
		this.attribvalue += fromCodePoint(cp);
	}
	/** @internal */
	onattribend(quote, endIndex) {
		var _a, _b;
		this.endIndex = endIndex;
		(_b = (_a = this.cbs).onattribute) === null || _b === void 0 || _b.call(_a, this.attribname, this.attribvalue, quote === QuoteType.Double ? "\"" : quote === QuoteType.Single ? "'" : quote === QuoteType.NoValue ? void 0 : null);
		if (this.attribs && !Object.prototype.hasOwnProperty.call(this.attribs, this.attribname)) this.attribs[this.attribname] = this.attribvalue;
		this.attribvalue = "";
	}
	getInstructionName(value) {
		const index = value.search(reNameEnd);
		let name = index < 0 ? value : value.substr(0, index);
		if (this.lowerCaseTagNames) name = name.toLowerCase();
		return name;
	}
	/** @internal */
	ondeclaration(start, endIndex) {
		this.endIndex = endIndex;
		const value = this.getSlice(start, endIndex);
		if (this.cbs.onprocessinginstruction) {
			const name = this.getInstructionName(value);
			this.cbs.onprocessinginstruction(`!${name}`, `!${value}`);
		}
		this.startIndex = endIndex + 1;
	}
	/** @internal */
	onprocessinginstruction(start, endIndex) {
		this.endIndex = endIndex;
		const value = this.getSlice(start, endIndex);
		if (this.cbs.onprocessinginstruction) {
			const name = this.getInstructionName(value);
			this.cbs.onprocessinginstruction(`?${name}`, `?${value}`);
		}
		this.startIndex = endIndex + 1;
	}
	/** @internal */
	oncomment(start, endIndex, offset) {
		var _a, _b, _c, _d;
		this.endIndex = endIndex;
		(_b = (_a = this.cbs).oncomment) === null || _b === void 0 || _b.call(_a, this.getSlice(start, endIndex - offset));
		(_d = (_c = this.cbs).oncommentend) === null || _d === void 0 || _d.call(_c);
		this.startIndex = endIndex + 1;
	}
	/** @internal */
	oncdata(start, endIndex, offset) {
		var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
		this.endIndex = endIndex;
		const value = this.getSlice(start, endIndex - offset);
		if (this.options.xmlMode || this.options.recognizeCDATA) {
			(_b = (_a = this.cbs).oncdatastart) === null || _b === void 0 || _b.call(_a);
			(_d = (_c = this.cbs).ontext) === null || _d === void 0 || _d.call(_c, value);
			(_f = (_e = this.cbs).oncdataend) === null || _f === void 0 || _f.call(_e);
		} else {
			(_h = (_g = this.cbs).oncomment) === null || _h === void 0 || _h.call(_g, `[CDATA[${value}]]`);
			(_k = (_j = this.cbs).oncommentend) === null || _k === void 0 || _k.call(_j);
		}
		this.startIndex = endIndex + 1;
	}
	/** @internal */
	onend() {
		var _a, _b;
		if (this.cbs.onclosetag) {
			this.endIndex = this.startIndex;
			for (let index = this.stack.length; index > 0; this.cbs.onclosetag(this.stack[--index], true));
		}
		(_b = (_a = this.cbs).onend) === null || _b === void 0 || _b.call(_a);
	}
	/**
	* Resets the parser to a blank state, ready to parse a new HTML document
	*/
	reset() {
		var _a, _b, _c, _d;
		(_b = (_a = this.cbs).onreset) === null || _b === void 0 || _b.call(_a);
		this.tokenizer.reset();
		this.tagname = "";
		this.attribname = "";
		this.attribs = null;
		this.stack.length = 0;
		this.startIndex = 0;
		this.endIndex = 0;
		(_d = (_c = this.cbs).onparserinit) === null || _d === void 0 || _d.call(_c, this);
		this.buffers.length = 0;
		this.bufferOffset = 0;
		this.writeIndex = 0;
		this.ended = false;
	}
	/**
	* Resets the parser, then parses a complete document and
	* pushes it to the handler.
	*
	* @param data Document to parse.
	*/
	parseComplete(data) {
		this.reset();
		this.end(data);
	}
	getSlice(start, end) {
		while (start - this.bufferOffset >= this.buffers[0].length) this.shiftBuffer();
		let slice = this.buffers[0].slice(start - this.bufferOffset, end - this.bufferOffset);
		while (end - this.bufferOffset > this.buffers[0].length) {
			this.shiftBuffer();
			slice += this.buffers[0].slice(0, end - this.bufferOffset);
		}
		return slice;
	}
	shiftBuffer() {
		this.bufferOffset += this.buffers[0].length;
		this.writeIndex--;
		this.buffers.shift();
	}
	/**
	* Parses a chunk of data and calls the corresponding callbacks.
	*
	* @param chunk Chunk to parse.
	*/
	write(chunk) {
		var _a, _b;
		if (this.ended) {
			(_b = (_a = this.cbs).onerror) === null || _b === void 0 || _b.call(_a, /* @__PURE__ */ new Error(".write() after done!"));
			return;
		}
		this.buffers.push(chunk);
		if (this.tokenizer.running) {
			this.tokenizer.write(chunk);
			this.writeIndex++;
		}
	}
	/**
	* Parses the end of the buffer and clears the stack, calls onend.
	*
	* @param chunk Optional final chunk to parse.
	*/
	end(chunk) {
		var _a, _b;
		if (this.ended) {
			(_b = (_a = this.cbs).onerror) === null || _b === void 0 || _b.call(_a, /* @__PURE__ */ new Error(".end() after done!"));
			return;
		}
		if (chunk) this.write(chunk);
		this.ended = true;
		this.tokenizer.end();
	}
	/**
	* Pauses parsing. The parser won't emit events until `resume` is called.
	*/
	pause() {
		this.tokenizer.pause();
	}
	/**
	* Resumes parsing after `pause` was called.
	*/
	resume() {
		this.tokenizer.resume();
		while (this.tokenizer.running && this.writeIndex < this.buffers.length) this.tokenizer.write(this.buffers[this.writeIndex++]);
		if (this.ended) this.tokenizer.end();
	}
	/**
	* Alias of `write`, for backwards compatibility.
	*
	* @param chunk Chunk to parse.
	* @deprecated
	*/
	parseChunk(chunk) {
		this.write(chunk);
	}
	/**
	* Alias of `end`, for backwards compatibility.
	*
	* @param chunk Optional final chunk to parse.
	* @deprecated
	*/
	done(chunk) {
		this.end(chunk);
	}
};
// node_modules/emdash/dist/registry-Dg5xaqhx.mjs
var CONTENT_MEDIA_USAGE_ADAPTER_ID = "content-media";
var CONTENT_MEDIA_USAGE_COLLECTION_SCOPE = "collection";
async function markContentMediaUsageCollectionStale(db, collectionSlug, lastErrorCode) {
	validateIdentifier(collectionSlug, "collection slug");
	const repo = new MediaUsageRepository(db);
	const identity = {
		adapterId: CONTENT_MEDIA_USAGE_ADAPTER_ID,
		scopeType: CONTENT_MEDIA_USAGE_COLLECTION_SCOPE,
		scopeKey: collectionSlug
	};
	const existing = await repo.findIndexStatus(identity);
	await repo.upsertIndexStatus({
		...identity,
		status: "stale",
		schemaVersion: existing?.schemaVersion ?? 2,
		startedAt: existing?.startedAt ?? null,
		completedAt: existing?.completedAt ?? null,
		cursor: existing?.cursor ?? null,
		indexedSourceCount: existing?.indexedSourceCount ?? 0,
		failedSourceCount: existing?.failedSourceCount ?? 0,
		lastErrorCode
	});
}
async function invalidateContentMediaUsageSchemaChange(db, collectionSlug) {
	validateIdentifier(collectionSlug, "collection slug");
	if (!await tableExists(db, "_emdash_media_usage_activation")) return false;
	if ((await db.selectFrom("_emdash_media_usage_activation").select("state").where("task_key", "=", "incremental_capture").executeTakeFirst())?.state !== "active") return false;
	if (!await new MediaUsageRepository(db).invalidateIndexStatusForSchemaChange(collectionSlug)) throw new Error(`Cannot invalidate media usage coverage for collection ${collectionSlug}`);
	return true;
}
async function markContentMediaUsageCollectionStaleSafely(db, collectionSlug, lastErrorCode) {
	try {
		await markContentMediaUsageCollectionStale(db, collectionSlug, lastErrorCode);
		return true;
	} catch (error) {
		console.error(`[media-usage] Failed to mark ${collectionSlug} stale:`, error);
		return false;
	}
}
var BLOCK_FIELD_TYPES = [
	"string",
	"text",
	"url",
	"number",
	"integer",
	"boolean",
	"datetime",
	"select",
	"multiSelect",
	"portableText",
	"image",
	"file",
	"repeater"
];
var SLUG_PATTERN$1 = /^[a-z][a-z0-9_]*$/;
var MIME_PATTERN = /^[a-z0-9][a-z0-9!#$&^_+\-.]*\/[a-z0-9!#$&^_+\-.]*$/i;
var MAX_SLUG_LENGTH$1 = 63;
var MAX_LABEL_LENGTH$1 = 200;
var RESERVED_VALUE_KEYS = /* @__PURE__ */ new Set([
	"_type",
	"_version",
	"_key"
]);
var BLOCK_FIELD_TYPE_SET$1 = new Set(BLOCK_FIELD_TYPES);
var REPEATER_TYPE_SET = new Set(REPEATER_SUB_FIELD_TYPES);
var VALIDATION_KEYS = {
	string: /* @__PURE__ */ new Set([
		"minLength",
		"maxLength",
		"pattern"
	]),
	text: /* @__PURE__ */ new Set([
		"minLength",
		"maxLength",
		"pattern"
	]),
	url: /* @__PURE__ */ new Set([
		"minLength",
		"maxLength",
		"pattern"
	]),
	number: /* @__PURE__ */ new Set(["min", "max"]),
	integer: /* @__PURE__ */ new Set(["min", "max"]),
	boolean: /* @__PURE__ */ new Set(),
	datetime: /* @__PURE__ */ new Set(),
	select: /* @__PURE__ */ new Set(["options"]),
	multiSelect: /* @__PURE__ */ new Set(["options"]),
	portableText: /* @__PURE__ */ new Set(),
	image: /* @__PURE__ */ new Set(["allowedMimeTypes"]),
	file: /* @__PURE__ */ new Set(["allowedMimeTypes"]),
	repeater: /* @__PURE__ */ new Set([
		"subFields",
		"minItems",
		"maxItems"
	])
};
function fail(path, message) {
	throw new SchemaError(`${path}: ${message}`, "VALIDATION_ERROR", { path });
}
function assertSlug(slug, path) {
	if (typeof slug !== "string" || slug.length === 0 || slug.length > MAX_SLUG_LENGTH$1 || !SLUG_PATTERN$1.test(slug)) fail(path, "must start with a letter and contain only lowercase letters, numbers, and underscores");
}
function assertLabel$1(label, path) {
	if (typeof label !== "string" || label.trim().length === 0 || label.length > MAX_LABEL_LENGTH$1) fail(path, `must contain between 1 and ${MAX_LABEL_LENGTH$1} characters`);
}
function isJsonValue(value, seen = /* @__PURE__ */ new Set()) {
	if (value === null || typeof value === "string" || typeof value === "boolean") return true;
	if (typeof value === "number") return Number.isFinite(value);
	if (typeof value !== "object") return false;
	if (seen.has(value)) return false;
	seen.add(value);
	if (Array.isArray(value)) {
		const valid = value.every((entry) => isJsonValue(entry, seen));
		seen.delete(value);
		return valid;
	}
	const prototype = Object.getPrototypeOf(value);
	if (prototype !== Object.prototype && prototype !== null) {
		seen.delete(value);
		return false;
	}
	const valid = Object.values(value).every((entry) => isJsonValue(entry, seen));
	seen.delete(value);
	return valid;
}
function validateOptions(values, path) {
	if (!Array.isArray(values) || values.length === 0) fail(path, "must be a non-empty array");
	if (values.some((value) => typeof value !== "string" || value.length === 0)) fail(path, "must contain non-empty strings");
	if (new Set(values).size !== values.length) fail(path, "must not contain duplicates");
}
function validateRepeaterSubFields(value, path, mode) {
	if (!Array.isArray(value) || value.length === 0) fail(path, "must be a non-empty array");
	const slugs = /* @__PURE__ */ new Set();
	for (const [index, subField] of value.entries()) {
		const fieldPath = `${path}[${index}]`;
		if (!subField || typeof subField !== "object" || Array.isArray(subField)) fail(fieldPath, "must be an object");
		const slug = "slug" in subField ? subField.slug : void 0;
		assertSlug(slug, `${fieldPath}.slug`);
		if (RESERVED_VALUE_KEYS.has(slug)) fail(`${fieldPath}.slug`, `"${slug}" is reserved`);
		if (slugs.has(slug)) fail(`${fieldPath}.slug`, `duplicate slug "${slug}"`);
		slugs.add(slug);
		assertLabel$1("label" in subField ? subField.label : void 0, `${fieldPath}.label`);
		const type = "type" in subField ? subField.type : void 0;
		if (typeof type !== "string" || !REPEATER_TYPE_SET.has(type)) fail(`${fieldPath}.type`, `unsupported repeater field type "${String(type)}"`);
		const options = "options" in subField ? subField.options : void 0;
		if (type === "select") validateOptions(options, `${fieldPath}.options`);
		else if (options !== void 0) fail(`${fieldPath}.options`, `is not supported for type "${type}"`);
		const required = "required" in subField ? subField.required : void 0;
		if (required !== void 0 && typeof required !== "boolean") fail(`${fieldPath}.required`, "must be a boolean");
		const darkVariant = "darkVariant" in subField ? subField.darkVariant : void 0;
		if (darkVariant !== void 0 && mode === "write") {
			if (type !== "image") fail(`${fieldPath}.darkVariant`, `is not supported for type "${type}"`);
			if (typeof darkVariant !== "boolean") fail(`${fieldPath}.darkVariant`, "must be a boolean");
		}
		const validation = "validation" in subField ? subField.validation : void 0;
		if (type === "image" && validation && typeof validation === "object" && !Array.isArray(validation)) {
			const allowedMimeTypes = "allowedMimeTypes" in validation ? validation.allowedMimeTypes : void 0;
			if (allowedMimeTypes !== void 0 && mode === "write") {
				validateOptions(allowedMimeTypes, `${fieldPath}.validation.allowedMimeTypes`);
				for (const mime of allowedMimeTypes) if (!MIME_PATTERN.test(mime)) fail(`${fieldPath}.validation.allowedMimeTypes`, `invalid MIME type "${mime}"`);
			}
		}
	}
}
function validateValidation(field, path, mode) {
	const validation = field.validation;
	if (validation === void 0) {
		if (field.type === "select" || field.type === "multiSelect") fail(`${path}.validation.options`, `is required for type "${field.type}"`);
		if (field.type === "repeater") fail(`${path}.validation.subFields`, "is required");
		return;
	}
	if (!validation || typeof validation !== "object" || Array.isArray(validation)) fail(`${path}.validation`, "must be an object");
	for (const key of Object.keys(validation)) if (!VALIDATION_KEYS[field.type].has(key)) fail(`${path}.validation.${key}`, `is not supported for type "${field.type}"`);
	for (const [minimum, maximum] of [
		["min", "max"],
		["minLength", "maxLength"],
		["minItems", "maxItems"]
	]) {
		const minimumValue = validation[minimum];
		const maximumValue = validation[maximum];
		if (minimumValue !== void 0 && (typeof minimumValue !== "number" || !Number.isFinite(minimumValue))) fail(`${path}.validation.${minimum}`, "must be a finite number");
		if (maximumValue !== void 0 && (typeof maximumValue !== "number" || !Number.isFinite(maximumValue))) fail(`${path}.validation.${maximum}`, "must be a finite number");
		if (typeof minimumValue === "number" && typeof maximumValue === "number" && minimumValue > maximumValue) fail(`${path}.validation.${maximum}`, `must be greater than or equal to ${minimum}`);
	}
	for (const key of [
		"minLength",
		"maxLength",
		"minItems",
		"maxItems"
	]) {
		const value = validation[key];
		if (value !== void 0 && (!Number.isInteger(value) || value < 0)) fail(`${path}.validation.${key}`, "must be a non-negative integer");
	}
	if (validation.pattern !== void 0) {
		if (typeof validation.pattern !== "string") fail(`${path}.validation.pattern`, "must be a string");
		try {
			RegExp(validation.pattern);
		} catch {
			fail(`${path}.validation.pattern`, "must be a valid regular expression");
		}
	}
	if (field.type === "select" || field.type === "multiSelect") validateOptions(validation.options, `${path}.validation.options`);
	if (field.type === "repeater") validateRepeaterSubFields(validation.subFields, `${path}.validation.subFields`, mode);
	if (validation.allowedMimeTypes !== void 0) {
		validateOptions(validation.allowedMimeTypes, `${path}.validation.allowedMimeTypes`);
		for (const mime of validation.allowedMimeTypes) if (!MIME_PATTERN.test(mime)) fail(`${path}.validation.allowedMimeTypes`, `invalid MIME type "${mime}"`);
	}
}
function validateBlockFields(fields, options = {}) {
	const mode = options.mode ?? "write";
	if (!Array.isArray(fields)) fail("fields", "must be an array");
	const slugs = /* @__PURE__ */ new Set();
	return fields.map((field, index) => {
		const path = `fields[${index}]`;
		if (!field || typeof field !== "object" || Array.isArray(field)) fail(path, "must be an object");
		assertSlug(field.slug, `${path}.slug`);
		if (RESERVED_VALUE_KEYS.has(field.slug)) fail(`${path}.slug`, `"${field.slug}" is reserved`);
		if (slugs.has(field.slug)) fail(`${path}.slug`, `duplicate slug "${field.slug}"`);
		slugs.add(field.slug);
		assertLabel$1(field.label, `${path}.label`);
		if (typeof field.type !== "string" || !BLOCK_FIELD_TYPE_SET$1.has(field.type)) fail(`${path}.type`, `unsupported block field type "${String(field.type)}"`);
		if (field.required !== void 0 && typeof field.required !== "boolean") fail(`${path}.required`, "must be a boolean");
		if (field.defaultValue !== void 0 && !isJsonValue(field.defaultValue)) fail(`${path}.defaultValue`, "must be a JSON value");
		if (field.options !== void 0) {
			if (field.type !== "image" && field.type !== "portableText") fail(`${path}.options`, `is not supported for type "${field.type}"`);
			for (const key of Object.keys(field.options)) if (key !== "darkVariant") fail(`${path}.options.${key}`, "is not a supported option");
			if (field.options.darkVariant !== void 0 && typeof field.options.darkVariant !== "boolean") fail(`${path}.options.darkVariant`, "must be a boolean");
		}
		validateValidation(field, path, mode);
		return field;
	});
}
function canonicalize(value) {
	if (Array.isArray(value)) return value.map(canonicalize);
	if (!value || typeof value !== "object") return value;
	const result = {};
	for (const [key, entry] of Object.entries(value).toSorted(([left], [right]) => left.localeCompare(right))) if (entry !== void 0) result[key] = canonicalize(entry);
	return result;
}
function contractFields(fields) {
	return fields.map((field) => ({
		slug: field.slug,
		type: field.type,
		required: field.required ?? false,
		...field.defaultValue !== void 0 ? { defaultValue: field.defaultValue } : {},
		...field.validation !== void 0 ? { validation: field.validation } : {},
		...field.options !== void 0 ? { options: field.options } : {}
	}));
}
function canonicalBlockFields(fields) {
	return JSON.stringify(canonicalize(contractFields(fields)));
}
async function fingerprintBlockFields(fields) {
	const bytes = new TextEncoder().encode(canonicalBlockFields(fields));
	const digest = await crypto.subtle.digest("SHA-256", bytes);
	return `block-type:v1:sha256:${Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("")}`;
}
function equal(a, b) {
	return JSON.stringify(canonicalize(a)) === JSON.stringify(canonicalize(b));
}
function difference(differences, path, change, compatibility) {
	differences.push({
		path,
		change,
		compatibility
	});
}
function compareLowerBound(differences, path, key, before, after) {
	if (before === after) return;
	const compatible = after === void 0 || before !== void 0 && after <= before;
	difference(differences, `${path}.validation.${key}`, "changed", compatible ? "compatible" : "breaking");
}
function compareUpperBound(differences, path, key, before, after) {
	if (before === after) return;
	const compatible = after === void 0 || before !== void 0 && after >= before;
	difference(differences, `${path}.validation.${key}`, "changed", compatible ? "compatible" : "breaking");
}
function compareSet(differences, path, before, after) {
	if (equal(before, after)) return;
	if (after === void 0) {
		difference(differences, path, "constraint removed", "compatible");
		return;
	}
	if (before === void 0) {
		difference(differences, path, "constraint added", "breaking");
		return;
	}
	const afterSet = new Set(after);
	difference(differences, path, "allowed values changed", before.some((value) => !afterSet.has(value)) ? "breaking" : "compatible");
}
function repeaterFields(fields) {
	return (fields ?? []).map((field) => ({
		slug: field.slug,
		label: field.label,
		type: field.type,
		required: field.required,
		...field.options || field.validation ? { validation: {
			...field.options ? { options: field.options } : {},
			...Array.isArray(field.validation?.allowedMimeTypes) ? { allowedMimeTypes: field.validation.allowedMimeTypes } : {}
		} } : {}
	}));
}
function compareValidation(differences, path, before, after) {
	const beforeValidation = before.validation;
	const afterValidation = after.validation;
	compareLowerBound(differences, path, "min", beforeValidation?.min, afterValidation?.min);
	compareUpperBound(differences, path, "max", beforeValidation?.max, afterValidation?.max);
	compareLowerBound(differences, path, "minLength", beforeValidation?.minLength, afterValidation?.minLength);
	compareUpperBound(differences, path, "maxLength", beforeValidation?.maxLength, afterValidation?.maxLength);
	compareLowerBound(differences, path, "minItems", beforeValidation?.minItems, afterValidation?.minItems);
	compareUpperBound(differences, path, "maxItems", beforeValidation?.maxItems, afterValidation?.maxItems);
	if (beforeValidation?.pattern !== afterValidation?.pattern) {
		const compatible = afterValidation?.pattern === void 0;
		difference(differences, `${path}.validation.pattern`, "changed", compatible ? "compatible" : "breaking");
	}
	compareSet(differences, `${path}.validation.options`, beforeValidation?.options, afterValidation?.options);
	compareSet(differences, `${path}.validation.allowedMimeTypes`, beforeValidation?.allowedMimeTypes, afterValidation?.allowedMimeTypes);
	if (before.type === "repeater" && after.type === "repeater") {
		const subFieldsPath = `${path}.validation.subFields`;
		compareFields(differences, subFieldsPath, repeaterFields(beforeValidation?.subFields), repeaterFields(afterValidation?.subFields));
		const beforeSubBySlug = new Map((beforeValidation?.subFields ?? []).map((sub) => [sub.slug, sub]));
		for (const afterSub of afterValidation?.subFields ?? []) {
			const beforeSub = beforeSubBySlug.get(afterSub.slug);
			if (!beforeSub || beforeSub.type !== afterSub.type) continue;
			if ((beforeSub.darkVariant ?? false) !== (afterSub.darkVariant ?? false)) difference(differences, `${subFieldsPath}.${afterSub.slug}.darkVariant`, "dark variant changed", afterSub.darkVariant ? "compatible" : "breaking");
		}
	}
}
function compareFields(differences, path, before, after) {
	const beforeBySlug = new Map(before.map((field) => [field.slug, field]));
	const afterBySlug = new Map(after.map((field) => [field.slug, field]));
	for (const field of before) if (!afterBySlug.has(field.slug)) difference(differences, `${path}.${field.slug}`, "field removed", "breaking");
	for (const field of after) {
		const previous = beforeBySlug.get(field.slug);
		const fieldPath = `${path}.${field.slug}`;
		if (!previous) {
			difference(differences, fieldPath, "field added", field.required ? "breaking" : "compatible");
			continue;
		}
		if (previous.type !== field.type) {
			difference(differences, `${fieldPath}.type`, "type changed", "breaking");
			continue;
		}
		if ((previous.required ?? false) !== (field.required ?? false)) difference(differences, `${fieldPath}.required`, "required changed", field.required ? "breaking" : "compatible");
		if (!equal(previous.defaultValue, field.defaultValue)) difference(differences, `${fieldPath}.defaultValue`, "default changed", "compatible");
		compareValidation(differences, fieldPath, previous, field);
		if ((previous.options?.darkVariant ?? false) !== (field.options?.darkVariant ?? false)) difference(differences, `${fieldPath}.options.darkVariant`, "dark variant changed", field.options?.darkVariant ? "compatible" : "breaking");
	}
}
function compareBlockFields(before, after) {
	const differences = [];
	compareFields(differences, "fields", before, after);
	return {
		compatible: differences.every((entry) => entry.compatibility === "compatible"),
		differences
	};
}
var SLUG_PATTERN = /^[a-z][a-z0-9_]*$/;
var MAX_SLUG_LENGTH = 63;
var MAX_LABEL_LENGTH = 200;
var UNIQUE_VIOLATION = /unique constraint failed|duplicate key value violates unique constraint/i;
var BLOCK_FIELD_TYPE_SET = new Set(BLOCK_FIELD_TYPES);
var REPEATER_SUB_FIELD_TYPE_SET$1 = new Set(REPEATER_SUB_FIELD_TYPES);
var RESERVED_BLOCK_TYPE_SLUGS = new Set(RESERVED_FIELD_SLUGS);
function isRecord$4(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
async function executeAtomicStatements(db, statements) {
	const batched = await executeAtomicBatchIfSupported(db, statements);
	if (batched) return batched.map((result) => result.rows.length);
	return withTransaction(db, async (trx) => {
		const counts = [];
		for (const statement of statements) counts.push((await statement.execute(trx)).rows.length);
		return counts;
	});
}
function assertBlockTypeSlug(slug) {
	if (slug.length === 0 || slug.length > MAX_SLUG_LENGTH || !SLUG_PATTERN.test(slug)) throw new SchemaError(`Invalid block type slug "${slug}"`, "INVALID_SLUG", { slug });
	if (RESERVED_BLOCK_TYPE_SLUGS.has(slug)) throw new SchemaError(`Block type slug "${slug}" is reserved`, "RESERVED_SLUG", { slug });
}
function assertLabel(label) {
	if (label.trim().length === 0 || label.length > MAX_LABEL_LENGTH) throw new SchemaError(`Block type label must contain between 1 and ${MAX_LABEL_LENGTH} characters`, "VALIDATION_ERROR", { path: "label" });
}
function sourceValue(source) {
	if (source === "user" || source === "seed") return source;
	throw new SchemaError(`Stored block type source "${source}" is unsupported`, "BLOCK_TYPE_VERSION_CONFLICT");
}
function parseStoredFields(raw) {
	const parsed = JSON.parse(raw);
	if (!Array.isArray(parsed)) throw new SchemaError("Stored block type fields are not an array", "BLOCK_TYPE_VERSION_CONFLICT");
	const unsupportedTypes = [];
	const fields = parsed.map((entry, index) => {
		if (!isRecord$4(entry) || typeof entry.slug !== "string" || typeof entry.label !== "string") throw new SchemaError(`Stored block type field at index ${index} is invalid`, "BLOCK_TYPE_VERSION_CONFLICT");
		const rawType = entry.type;
		if (typeof rawType !== "string") throw new SchemaError(`Stored block type field at index ${index} has no valid type`, "BLOCK_TYPE_VERSION_CONFLICT");
		const type = BLOCK_FIELD_TYPE_SET.has(rawType) ? rawType : "string";
		if (!BLOCK_FIELD_TYPE_SET.has(rawType)) unsupportedTypes.push({
			type: rawType,
			path: `fields[${index}].type`
		});
		if (type === "repeater" && isRecord$4(entry.validation)) {
			const subFields = entry.validation.subFields;
			if (Array.isArray(subFields)) for (const [subIndex, subField] of subFields.entries()) {
				if (!isRecord$4(subField) || typeof subField.type !== "string") continue;
				if (!REPEATER_SUB_FIELD_TYPE_SET$1.has(subField.type)) unsupportedTypes.push({
					type: subField.type,
					path: `fields[${index}].validation.subFields[${subIndex}].type`
				});
			}
		}
		return {
			...entry,
			type
		};
	});
	return {
		fields: unsupportedTypes.length === 0 ? validateBlockFields(fields, { mode: "read" }) : fields,
		unsupportedTypes
	};
}
function mapVersion(row, currentVersion) {
	const parsed = parseStoredFields(row.fields);
	return {
		id: row.id,
		blockTypeId: row.block_type_id,
		version: row.version,
		fields: parsed.fields,
		fingerprint: row.fingerprint,
		active: row.version === currentVersion,
		unsupportedTypes: parsed.unsupportedTypes.length > 0 ? parsed.unsupportedTypes : void 0,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
function mapBlockType(row, versions) {
	return {
		id: row.id,
		slug: row.slug,
		label: row.label,
		description: row.description ?? void 0,
		icon: row.icon ?? void 0,
		category: row.category ?? void 0,
		currentVersion: row.current_version,
		source: sourceValue(row.source),
		versions: versions.map((version) => mapVersion(version, row.current_version)),
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
function activeVersion(blockType) {
	const version = blockType.versions.find((candidate) => candidate.version === blockType.currentVersion);
	if (!version) throw new SchemaError(`Block type "${blockType.slug}" has no active version ${blockType.currentVersion}`, "BLOCK_TYPE_VERSION_CONFLICT", {
		slug: blockType.slug,
		version: blockType.currentVersion
	});
	return version;
}
var BlockTypeRegistry = class {
	constructor(db) {
		this.db = db;
	}
	async listBlockTypes() {
		const [types, versions] = await Promise.all([this.db.selectFrom("_emdash_block_types").selectAll().orderBy("slug", "asc").execute(), this.db.selectFrom("_emdash_block_type_versions").selectAll().orderBy("block_type_id", "asc").orderBy("version", "asc").execute()]);
		const byType = /* @__PURE__ */ new Map();
		for (const version of versions) {
			const entries = byType.get(version.block_type_id) ?? [];
			entries.push(version);
			byType.set(version.block_type_id, entries);
		}
		return types.map((type) => mapBlockType(type, byType.get(type.id) ?? []));
	}
	async getBlockType(slug) {
		const row = await this.db.selectFrom("_emdash_block_types").selectAll().where("slug", "=", slug).executeTakeFirst();
		if (!row) return null;
		return mapBlockType(row, await this.db.selectFrom("_emdash_block_type_versions").selectAll().where("block_type_id", "=", row.id).orderBy("version", "asc").execute());
	}
	async listAffectedCollections(blockTypeSlug) {
		const rows = await this.db.selectFrom("_emdash_fields as field").innerJoin("_emdash_collections as collection", "collection.id", "field.collection_id").select(["collection.slug as collection", "field.validation"]).where("field.type", "=", "blocks").execute();
		const affected = /* @__PURE__ */ new Set();
		for (const row of rows) {
			if (!row.validation) continue;
			const validation = JSON.parse(row.validation);
			if (!isRecord$4(validation)) continue;
			const allowed = Array.isArray(validation.allowedTypes) ? validation.allowedTypes : [];
			const retired = Array.isArray(validation.retiredTypes) ? validation.retiredTypes : [];
			if ([...allowed, ...retired].includes(blockTypeSlug)) affected.add(row.collection);
		}
		return [...affected].toSorted();
	}
	async beginMediaSchemaMutation(slug) {
		const invalidated = /* @__PURE__ */ new Set();
		for (const collection of await this.listAffectedCollections(slug)) if (await invalidateContentMediaUsageSchemaChange(this.db, collection)) invalidated.add(collection);
		return invalidated;
	}
	async notifyMutation(slug, mediaInvalidated) {
		const collections = await this.listAffectedCollections(slug);
		for (const collection of collections) {
			invalidateSchemaCache(collection);
			if (!mediaInvalidated) continue;
			if (mediaInvalidated.has(collection)) await invalidateContentMediaUsageSchemaChange(this.db, collection);
			else await markContentMediaUsageCollectionStaleSafely(this.db, collection, "CONTENT_USAGE_STALE");
		}
		refreshDevTypes();
	}
	async createBlockType(input) {
		assertBlockTypeSlug(input.slug);
		assertLabel(input.label);
		if (input.source !== void 0 && input.source !== "user" && input.source !== "seed") throw new SchemaError(`Invalid block type source "${String(input.source)}"`, "VALIDATION_ERROR", { path: "source" });
		const fields = validateBlockFields(input.fields);
		const fingerprint = await fingerprintBlockFields(fields);
		const typeId = ulid();
		const versionId = ulid();
		const mediaInvalidated = await this.beginMediaSchemaMutation(input.slug);
		try {
			await executeAtomicStatements(this.db, [sql`
					INSERT INTO _emdash_block_types (
						id, slug, label, description, icon, category, current_version, source
					) VALUES (
						${typeId}, ${input.slug}, ${input.label}, ${input.description ?? null},
						${input.icon ?? null}, ${input.category ?? null}, 1, ${input.source ?? "user"}
					)
					RETURNING id
				`, sql`
					INSERT INTO _emdash_block_type_versions (
						id, block_type_id, version, fields, fingerprint
					) VALUES (
						${versionId}, ${typeId}, 1, ${JSON.stringify(fields)}, ${fingerprint}
					)
					RETURNING id
				`]);
		} catch (error) {
			if (error instanceof Error && UNIQUE_VIOLATION.test(error.message)) throw new SchemaError(`Block type "${input.slug}" already exists`, "BLOCK_TYPE_EXISTS", { slug: input.slug });
			throw error;
		}
		const created = await this.getBlockType(input.slug);
		if (!created) throw new SchemaError(`Block type "${input.slug}" was not created`, "BLOCK_TYPE_NOT_FOUND");
		await this.notifyMutation(input.slug, mediaInvalidated);
		return created;
	}
	async updateBlockType(slug, input) {
		const existing = await this.getBlockType(slug);
		if (!existing) throw new SchemaError(`Block type "${slug}" not found`, "BLOCK_TYPE_NOT_FOUND", { slug });
		const active = activeVersion(existing);
		if (active.unsupportedTypes?.length) throw new SchemaError(`Block type "${slug}" contains unsupported field types`, "UNSUPPORTED_FIELD_TYPE", { unsupportedTypes: active.unsupportedTypes });
		if (active.fingerprint !== input.expectedFingerprint) throw new SchemaError(`Block type "${slug}" changed since it was read`, "CONFLICT", {
			expectedFingerprint: input.expectedFingerprint,
			actualFingerprint: active.fingerprint
		});
		if (input.label !== void 0) assertLabel(input.label);
		const fields = input.fields === void 0 ? void 0 : validateBlockFields(input.fields);
		const compatibility = fields ? compareBlockFields(active.fields, fields) : void 0;
		if (compatibility && !compatibility.compatible && !input.breaking) throw new SchemaError(`Block type "${slug}" update requires a new version`, "BLOCK_TYPE_BREAKING_CHANGE", { differences: compatibility.differences });
		const nextFingerprint = fields ? await fingerprintBlockFields(fields) : active.fingerprint;
		const metadataAssignments = [sql`updated_at = ${currentTimestampValue(this.db)}`];
		if (input.label !== void 0) metadataAssignments.push(sql`label = ${input.label}`);
		if (input.description !== void 0) metadataAssignments.push(sql`description = ${input.description}`);
		if (input.icon !== void 0) metadataAssignments.push(sql`icon = ${input.icon}`);
		if (input.category !== void 0) metadataAssignments.push(sql`category = ${input.category}`);
		const metadataUpdate = sql`
			UPDATE _emdash_block_types
			SET ${sql.join(metadataAssignments, sql`, `)}
			WHERE id = ${existing.id}
				AND EXISTS (
					SELECT 1 FROM _emdash_block_type_versions
					WHERE block_type_id = ${existing.id}
						AND version = _emdash_block_types.current_version
						AND fingerprint = ${input.expectedFingerprint}
				)
			RETURNING id
		`;
		const mediaInvalidated = fields && nextFingerprint !== active.fingerprint ? await this.beginMediaSchemaMutation(slug) : void 0;
		if (compatibility && !compatibility.compatible && fields) {
			if (!existing.versions.find((version) => version.version !== existing.currentVersion && version.fingerprint === nextFingerprint && JSON.stringify(version.fields) === JSON.stringify(fields))) {
				const nextVersion = Math.max(...existing.versions.map((version) => version.version)) + 1;
				try {
					const counts = await executeAtomicStatements(this.db, [sql`
							INSERT INTO _emdash_block_type_versions (
								id, block_type_id, version, fields, fingerprint
							)
							SELECT
								${ulid()}, ${existing.id}, ${nextVersion},
								${JSON.stringify(fields)}, ${nextFingerprint}
							WHERE EXISTS (
								SELECT 1 FROM _emdash_block_type_versions
								WHERE block_type_id = ${existing.id}
									AND version = ${existing.currentVersion}
									AND fingerprint = ${input.expectedFingerprint}
							)
							RETURNING id
						`, metadataUpdate]);
					if (counts[0] !== 1 || counts[1] !== 1) throw new SchemaError(`Block type "${slug}" changed since it was read`, "CONFLICT");
				} catch (error) {
					if (error instanceof SchemaError) throw error;
					if (error instanceof Error && UNIQUE_VIOLATION.test(error.message)) {
						const raced = (await this.getBlockType(slug))?.versions.find((version) => version.version === nextVersion);
						if (raced?.fingerprint !== nextFingerprint || JSON.stringify(raced.fields) !== JSON.stringify(fields)) throw new SchemaError(`Block type "${slug}" version ${nextVersion} was created concurrently with a different contract`, "BLOCK_TYPE_VERSION_CONFLICT", { version: nextVersion });
					} else throw error;
				}
			} else if ((await executeAtomicStatements(this.db, [metadataUpdate]))[0] !== 1) throw new SchemaError(`Block type "${slug}" changed since it was read`, "CONFLICT");
		} else if (fields) {
			const counts = await executeAtomicStatements(this.db, [metadataUpdate, sql`
					UPDATE _emdash_block_type_versions
					SET fields = ${JSON.stringify(fields)},
						fingerprint = ${nextFingerprint},
						updated_at = ${currentTimestampValue(this.db)}
					WHERE block_type_id = ${existing.id}
						AND version = ${active.version}
						AND fingerprint = ${input.expectedFingerprint}
					RETURNING id
				`]);
			if (counts[0] !== 1 || counts[1] !== 1) throw new SchemaError(`Block type "${slug}" changed since it was read`, "CONFLICT");
		} else if ((await executeAtomicStatements(this.db, [metadataUpdate]))[0] !== 1) throw new SchemaError(`Block type "${slug}" changed since it was read`, "CONFLICT");
		const updated = await this.getBlockType(slug);
		if (!updated) throw new SchemaError(`Block type "${slug}" not found`, "BLOCK_TYPE_NOT_FOUND");
		await this.notifyMutation(slug, mediaInvalidated);
		return updated;
	}
	async applySeedBlockType(input, onConflict = "skip") {
		assertBlockTypeSlug(input.slug);
		assertLabel(input.label);
		const versions = await Promise.all(input.versions.toSorted((left, right) => left.version - right.version).map(async (version) => ({
			version: version.version,
			fields: validateBlockFields(version.fields),
			fingerprint: await fingerprintBlockFields(version.fields)
		})));
		if (versions.length === 0 || versions[0]?.version !== 1 || versions.some((version, index) => !Number.isInteger(version.version) || version.version < 1 || index > 0 && version.version !== versions[index - 1].version + 1)) throw new SchemaError(`Block type "${input.slug}" versions must be contiguous positive integers starting at 1`, "BLOCK_TYPE_VERSION_CONFLICT");
		if (!versions.some((version) => version.version === input.currentVersion)) throw new SchemaError(`Block type "${input.slug}" currentVersion ${input.currentVersion} is not declared`, "BLOCK_TYPE_VERSION_CONFLICT");
		const existing = await this.getBlockType(input.slug);
		if (existing && onConflict === "error") throw new SchemaError(`Block type "${input.slug}" already exists`, "BLOCK_TYPE_EXISTS");
		if (existing && onConflict === "skip") return existing;
		const mediaInvalidated = await this.beginMediaSchemaMutation(input.slug);
		if (!existing) {
			const typeId = ulid();
			const statements = [sql`
					INSERT INTO _emdash_block_types (
						id, slug, label, description, icon, category, current_version, source
					) VALUES (
						${typeId}, ${input.slug}, ${input.label}, ${input.description ?? null},
						${input.icon ?? null}, ${input.category ?? null}, ${input.currentVersion}, 'seed'
					)
					RETURNING id
				`];
			for (const version of versions) statements.push(sql`
					INSERT INTO _emdash_block_type_versions (
						id, block_type_id, version, fields, fingerprint
					) VALUES (
						${ulid()}, ${typeId}, ${version.version},
						${JSON.stringify(version.fields)}, ${version.fingerprint}
					)
					RETURNING id
				`);
			try {
				await executeAtomicStatements(this.db, statements);
			} catch (error) {
				if (error instanceof Error && UNIQUE_VIOLATION.test(error.message)) throw new SchemaError(`Block type "${input.slug}" already exists`, "BLOCK_TYPE_EXISTS");
				throw error;
			}
		} else {
			const statements = [sql`
					UPDATE _emdash_block_types
					SET label = ${input.label}, description = ${input.description ?? null},
						icon = ${input.icon ?? null}, category = ${input.category ?? null},
						updated_at = ${currentTimestampValue(this.db)}
					WHERE id = ${existing.id}
					RETURNING id
				`];
			for (const version of versions) {
				const stored = existing.versions.find((candidate) => candidate.version === version.version);
				if (stored) {
					if (stored.unsupportedTypes?.length) throw new SchemaError(`Block type "${input.slug}" version ${version.version} contains unsupported field types`, "UNSUPPORTED_FIELD_TYPE", { unsupportedTypes: stored.unsupportedTypes });
					if (stored.fingerprint !== version.fingerprint && !compareBlockFields(stored.fields, version.fields).compatible) throw new SchemaError(`Block type "${input.slug}" version ${version.version} has an incompatible stored contract`, "BLOCK_TYPE_VERSION_CONFLICT", { version: version.version });
					statements.push(sql`
						UPDATE _emdash_block_type_versions
						SET fields = ${JSON.stringify(version.fields)},
							fingerprint = ${version.fingerprint},
							updated_at = ${currentTimestampValue(this.db)}
						WHERE id = ${stored.id}
						RETURNING id
					`);
				} else statements.push(sql`
						INSERT INTO _emdash_block_type_versions (
							id, block_type_id, version, fields, fingerprint
						) VALUES (
							${ulid()}, ${existing.id}, ${version.version},
							${JSON.stringify(version.fields)}, ${version.fingerprint}
						)
						RETURNING id
					`);
			}
			statements.push(sql`
				UPDATE _emdash_block_types
				SET current_version = ${input.currentVersion},
					updated_at = ${currentTimestampValue(this.db)}
				WHERE id = ${existing.id}
				RETURNING id
			`);
			await executeAtomicStatements(this.db, statements);
		}
		const applied = await this.getBlockType(input.slug);
		if (!applied) throw new SchemaError(`Block type "${input.slug}" not found`, "BLOCK_TYPE_NOT_FOUND");
		await this.notifyMutation(input.slug, mediaInvalidated);
		return applied;
	}
	async activateVersion(slug, version, expectedFingerprint) {
		const existing = await this.getBlockType(slug);
		if (!existing) throw new SchemaError(`Block type "${slug}" not found`, "BLOCK_TYPE_NOT_FOUND", { slug });
		const active = activeVersion(existing);
		if (active.fingerprint !== expectedFingerprint) throw new SchemaError(`Block type "${slug}" changed since it was read`, "CONFLICT", {
			expectedFingerprint,
			actualFingerprint: active.fingerprint
		});
		const target = existing.versions.find((candidate) => candidate.version === version);
		if (!target) throw new SchemaError(`Block type "${slug}" has no version ${version}`, "BLOCK_TYPE_VERSION_CONFLICT", {
			slug,
			version
		});
		if (target.unsupportedTypes?.length) throw new SchemaError(`Block type "${slug}" version ${version} contains unsupported field types`, "UNSUPPORTED_FIELD_TYPE", { unsupportedTypes: target.unsupportedTypes });
		const mediaInvalidated = version !== existing.currentVersion ? await this.beginMediaSchemaMutation(slug) : void 0;
		if (version !== existing.currentVersion) {
			if ((await sql`
				UPDATE _emdash_block_types
				SET current_version = ${version},
					updated_at = ${currentTimestampValue(this.db)}
				WHERE id = ${existing.id}
					AND current_version = ${existing.currentVersion}
					AND EXISTS (
						SELECT 1 FROM _emdash_block_type_versions
						WHERE block_type_id = ${existing.id}
							AND version = ${existing.currentVersion}
							AND fingerprint = ${expectedFingerprint}
					)
				RETURNING id
			`.execute(this.db)).rows.length !== 1) throw new SchemaError(`Block type "${slug}" changed since it was read`, "CONFLICT");
		}
		const updated = await this.getBlockType(slug);
		if (!updated) throw new SchemaError(`Block type "${slug}" not found`, "BLOCK_TYPE_NOT_FOUND");
		await this.notifyMutation(slug, mediaInvalidated);
		return updated;
	}
};
async function buildContentMediaUsageFieldFingerprint(discovery) {
	return (await buildCanonicalSha256Fingerprint("media-usage-fields:v1:sha256:", {
		fingerprintVersion: 1,
		contentSourceSchemaVersion: 2,
		extractionFields: discovery.extractionFields.map((field) => ({
			slug: field.slug,
			type: field.type,
			...field.type === "blocks" ? { blockTypes: (field.blockTypes ?? []).map((type) => ({
				slug: type.slug,
				currentVersion: type.currentVersion,
				versions: type.versions.map((version) => ({
					version: version.version,
					fingerprint: version.fingerprint
				}))
			})) } : {},
			...field.type === "repeater" ? { subFields: (field.validation?.subFields ?? []).map((subField) => ({
				slug: subField.slug,
				type: subField.type
			})).toSorted(compareFieldIdentity) } : {}
		})).toSorted(compareFieldIdentity),
		displayFieldSlugs: discovery.displayFieldSlugs.toSorted(compareStrings)
	})).fingerprint;
}
var MediaUsageFieldDiscoveryError = class extends Error {
	constructor(message, code) {
		super(message);
		this.code = code;
		this.name = "MediaUsageFieldDiscoveryError";
	}
};
var DISPLAY_FIELD_SLUGS = ["title", "name"];
var SUPPORTED_TOP_LEVEL_TYPES = [
	"file",
	"image",
	"portableText",
	"string",
	"url"
];
async function loadContentMediaUsageFields(db, collectionSlug, collectionId) {
	validateIdentifier(collectionSlug, "collection slug");
	let query = db.selectFrom("_emdash_fields").innerJoin("_emdash_collections", "_emdash_collections.id", "_emdash_fields.collection_id").select([
		"_emdash_fields.slug",
		"_emdash_fields.type",
		"_emdash_fields.validation"
	]).where("_emdash_collections.slug", "=", collectionSlug);
	if (collectionId !== void 0) query = query.where("_emdash_collections.id", "=", collectionId);
	const rows = (await query.execute()).filter((row) => !isStoragelessFieldRow(row));
	const extractionFields = [];
	const rowBySlug = /* @__PURE__ */ new Map();
	const allBlockTypes = rows.some((row) => row.type === "blocks") ? await new BlockTypeRegistry(db).listBlockTypes() : [];
	for (const row of rows) {
		rowBySlug.set(row.slug, row);
		if (isSupportedTopLevelType(row.type)) {
			validateIdentifier(row.slug, "media usage field slug");
			extractionFields.push({
				slug: row.slug,
				type: row.type
			});
			continue;
		}
		if (row.type === "repeater") {
			validateIdentifier(row.slug, "media usage field slug");
			const subFields = normalizeRepeaterMediaSubFields(row.validation);
			if (subFields.length > 0) extractionFields.push({
				slug: row.slug,
				type: "repeater",
				validation: { subFields }
			});
		}
		if (row.type === "blocks") {
			validateIdentifier(row.slug, "media usage field slug");
			const blockTypes = resolveMediaBlockTypes(allBlockTypes, parseBlockTypeSlugs(row.validation));
			extractionFields.push({
				slug: row.slug,
				type: "blocks",
				blockTypes
			});
		}
	}
	extractionFields.sort((a, b) => a.slug.localeCompare(b.slug));
	return {
		extractionFields,
		displayFieldSlugs: DISPLAY_FIELD_SLUGS.filter((slug) => {
			if (!rowBySlug.has(slug)) return false;
			validateIdentifier(slug, "media usage display field slug");
			return true;
		})
	};
}
function parseBlockTypeSlugs(rawValidation) {
	const validation = parseValidation(rawValidation, "block");
	if (!isRecord$3(validation)) throw new MediaUsageFieldDiscoveryError("Blocks field validation must be an object before media usage can be discovered", "INVALID_BLOCK_VALIDATION");
	const allowed = Array.isArray(validation.allowedTypes) ? validation.allowedTypes : [];
	const retired = Array.isArray(validation.retiredTypes) ? validation.retiredTypes : [];
	const values = [...allowed, ...retired];
	if (values.some((value) => typeof value !== "string")) throw new MediaUsageFieldDiscoveryError("Blocks field type lists must contain strings before media usage can be discovered", "INVALID_BLOCK_VALIDATION");
	return [...new Set(values)];
}
function resolveMediaBlockTypes(types, slugs) {
	const bySlug = new Map(types.map((type) => [type.slug, type]));
	return slugs.map((slug) => {
		const type = bySlug.get(slug);
		if (!type || type.versions.some((version) => version.unsupportedTypes?.length)) throw new MediaUsageFieldDiscoveryError(`Block type "${slug}" cannot be resolved for media usage`, "UNSUPPORTED_BLOCK_DEFINITION");
		return type;
	});
}
function normalizeRepeaterMediaSubFields(rawValidation) {
	const validation = parseValidation(rawValidation, "repeater");
	if (!isRecord$3(validation) || !Array.isArray(validation.subFields)) return [];
	const subFields = [];
	for (const subField of validation.subFields) {
		if (!isRecord$3(subField)) continue;
		if (subField.type !== "image" && subField.type !== "string" && subField.type !== "url") continue;
		if (typeof subField.slug !== "string") continue;
		validateIdentifier(subField.slug, "media usage repeater sub-field slug");
		subFields.push({
			slug: subField.slug,
			type: subField.type
		});
	}
	return subFields.toSorted((a, b) => a.slug.localeCompare(b.slug));
}
function parseValidation(rawValidation, kind) {
	if (!rawValidation) return null;
	try {
		return JSON.parse(rawValidation);
	} catch {
		throw new MediaUsageFieldDiscoveryError(`${kind === "block" ? "Blocks" : "Repeater"} field validation must be valid JSON before media usage can be discovered`, kind === "block" ? "INVALID_BLOCK_VALIDATION" : "INVALID_REPEATER_VALIDATION");
	}
}
function isSupportedTopLevelType(value) {
	return SUPPORTED_TOP_LEVEL_TYPES.includes(value);
}
function isRecord$3(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function compareFieldIdentity(a, b) {
	return compareStrings(a.slug, b.slug);
}
function compareStrings(a, b) {
	return a < b ? -1 : a > b ? 1 : 0;
}
var CONTENT_USAGE_LOCKS_KEY = Symbol.for("emdash.mediaUsage.contentLocks.v2");
var CONTENT_USAGE_COLLECTION_LOCKS_KEY = Symbol.for("emdash.mediaUsage.collectionLocks.v2");
var CONTENT_USAGE_LOCK_POLL_MS = 5;
var CONTENT_USAGE_LOCK_DEADLINE_MS = 6e4;
var CONTENT_USAGE_LOCK_MAX_WAIT_MS = 75e3;
function withContentUsageLock(collectionSlug, contentId, fn) {
	return withPolledContentUsageLock(getLocks(CONTENT_USAGE_LOCKS_KEY), `${collectionSlug}\0${contentId}`, fn);
}
function withContentUsageCollectionLock(collectionSlug, fn) {
	return withPolledContentUsageLock(getLocks(CONTENT_USAGE_COLLECTION_LOCKS_KEY), collectionSlug, fn);
}
async function withPolledContentUsageLock(locks, key, fn) {
	const waitStartedAt = Date.now();
	for (;;) {
		const held = locks.get(key);
		if (!held || Date.now() - held.startedAt > CONTENT_USAGE_LOCK_DEADLINE_MS) break;
		if (Date.now() - waitStartedAt > CONTENT_USAGE_LOCK_MAX_WAIT_MS) throw new Error("Timed out waiting for media usage lock");
		await new Promise((resolve) => setTimeout(resolve, CONTENT_USAGE_LOCK_POLL_MS));
	}
	const claim = { startedAt: Date.now() };
	locks.set(key, claim);
	try {
		return await fn();
	} finally {
		if (locks.get(key) === claim) locks.delete(key);
	}
}
function getLocks(symbol) {
	const global = globalThis;
	const existing = global[symbol];
	if (existing instanceof Map) return existing;
	const locks = /* @__PURE__ */ new Map();
	global[symbol] = locks;
	return locks;
}
var URL_LIKE_RE = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function extractMediaUsageOccurrences({ fields, data, siteOrigin }) {
	const occurrences = [];
	const context = {
		seen: /* @__PURE__ */ new Set(),
		siteOrigin
	};
	for (const field of fields) {
		const value = data[field.slug];
		if (field.type === "string" || field.type === "url") {
			addLinkOccurrence(occurrences, context, field.slug, field.slug, value);
			continue;
		}
		if (field.type === "image") {
			addImageOccurrences(occurrences, context, field.slug, field.slug, value);
			continue;
		}
		if (field.type === "file") {
			addOccurrence(occurrences, context, {
				fieldSlug: field.slug,
				fieldPath: field.slug,
				referenceType: "file_field",
				value,
				fallbackKind: null
			});
			continue;
		}
		if (field.type === "repeater") {
			extractRepeaterOccurrences(occurrences, context, field.slug, value, field.validation?.subFields);
			continue;
		}
		if (field.type === "portableText") {
			extractPortableTextOccurrences(occurrences, context, field.slug, value);
			continue;
		}
		if (field.type === "blocks") extractBlockOccurrences(occurrences, context, field, value);
	}
	return occurrences;
}
function extractRepeaterOccurrences(occurrences, context, fieldSlug, value, subFields, pathPrefix = fieldSlug) {
	if (!Array.isArray(value) || !Array.isArray(subFields)) return;
	for (const [itemIndex, item] of value.entries()) {
		if (!isRecord$2(item)) continue;
		for (const subField of subFields) {
			if (subField.type === "string" || subField.type === "url") {
				addLinkOccurrence(occurrences, context, fieldSlug, `${pathPrefix}[${itemIndex}].${subField.slug}`, item[subField.slug]);
				continue;
			}
			if (subField.type !== "image") continue;
			addImageOccurrences(occurrences, context, fieldSlug, `${pathPrefix}[${itemIndex}].${subField.slug}`, item[subField.slug]);
		}
	}
}
function addImageOccurrences(occurrences, context, fieldSlug, fieldPath, value) {
	addOccurrence(occurrences, context, {
		fieldSlug,
		fieldPath,
		referenceType: "image_field",
		value,
		fallbackKind: "image"
	});
	if (isRecord$2(value) && value.darkVariant != null) addOccurrence(occurrences, context, {
		fieldSlug,
		fieldPath: `${fieldPath}.darkVariant`,
		referenceType: "image_field",
		value: value.darkVariant,
		fallbackKind: "image"
	});
}
function extractPortableTextOccurrences(occurrences, context, fieldSlug, value, pathPrefix = fieldSlug) {
	if (!Array.isArray(value)) return;
	for (const [blockIndex, block] of value.entries()) {
		if (!isRecord$2(block)) continue;
		if (block._type === "block" && Array.isArray(block.markDefs)) for (const [markIndex, mark] of block.markDefs.entries()) {
			if (!isRecord$2(mark)) continue;
			addLinkOccurrence(occurrences, context, fieldSlug, `${pathPrefix}[${blockIndex}].markDefs[${markIndex}].href`, mark.href);
		}
		if (block._type === "htmlBlock" && typeof block.html === "string") {
			const keys = /* @__PURE__ */ new Set();
			new Parser({ onopentag(_name, attribs) {
				for (const name of ["href", "src"]) {
					const url = attribs[name];
					const key = typeof url === "string" ? storageKeyFromLocalMediaFileUrl(url, context.siteOrigin) : null;
					if (key && !keys.has(key)) {
						addLinkOccurrence(occurrences, context, fieldSlug, `${pathPrefix}[${blockIndex}].html`, url, keys.size);
						keys.add(key);
					}
				}
			} }).end(block.html);
		}
		if (block._type === "image") {
			addPortableTextAssetOccurrence(occurrences, context, fieldSlug, `${pathPrefix}[${blockIndex}]`, block.asset, "image");
			if (isRecord$2(block.darkVariant)) addPortableTextAssetOccurrence(occurrences, context, fieldSlug, `${pathPrefix}[${blockIndex}].darkVariant`, block.darkVariant.asset, "image");
			continue;
		}
		if (isPortableTextVideoBlock(block)) {
			addPortableTextAssetOccurrence(occurrences, context, fieldSlug, `${pathPrefix}[${blockIndex}]`, block.asset, "video");
			continue;
		}
		if (block._type === "gallery" && Array.isArray(block.images)) for (const [imageIndex, image] of block.images.entries()) {
			if (!isRecord$2(image)) continue;
			addPortableTextAssetOccurrence(occurrences, context, fieldSlug, `${pathPrefix}[${blockIndex}].images[${imageIndex}]`, image.asset, "image");
		}
	}
}
var MediaUsageBlockResolutionError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "MediaUsageBlockResolutionError";
	}
};
function extractBlockOccurrences(occurrences, context, field, value) {
	if (!Array.isArray(value)) return;
	const types = new Map((field.blockTypes ?? []).map((type) => [type.slug, type]));
	for (const [index, block] of value.entries()) {
		if (!isRecord$2(block)) continue;
		if (typeof block._type !== "string" || typeof block._version !== "number" || typeof block._key !== "string" || block._key.length === 0) throw new MediaUsageBlockResolutionError(`Block at ${field.slug}[${index}] has invalid identity metadata`);
		const type = types.get(block._type);
		const version = type?.versions.find((candidate) => candidate.version === block._version);
		if (!type || !version || version.unsupportedTypes?.length) throw new MediaUsageBlockResolutionError(`Block at ${field.slug}[${index}] has no retained definition`);
		const pathPrefix = `${field.slug}.${block._key}`;
		for (const nestedField of version.fields) {
			const nestedValue = block[nestedField.slug];
			const nestedPath = `${pathPrefix}.${nestedField.slug}`;
			if (nestedField.type === "string" || nestedField.type === "url") addLinkOccurrence(occurrences, context, field.slug, nestedPath, nestedValue);
			else if (nestedField.type === "image") addImageOccurrences(occurrences, context, field.slug, nestedPath, nestedValue);
			else if (nestedField.type === "file") addOccurrence(occurrences, context, {
				fieldSlug: field.slug,
				fieldPath: nestedPath,
				referenceType: "file_field",
				value: nestedValue,
				fallbackKind: null
			});
			else if (nestedField.type === "portableText") extractPortableTextOccurrences(occurrences, context, field.slug, nestedValue, nestedPath);
			else if (nestedField.type === "repeater") extractRepeaterOccurrences(occurrences, context, field.slug, nestedValue, nestedField.validation?.subFields, nestedPath);
		}
	}
}
function addPortableTextAssetOccurrence(occurrences, context, fieldSlug, pathPrefix, asset, kind) {
	if (!isRecord$2(asset)) return;
	const provider = normalizeProvider(asset.provider);
	const fieldPath = (key) => `${pathPrefix}.asset.${key}`;
	const referenceType = kind === "video" ? "portable_text_video" : "portable_text_image";
	const mimeType = normalizeMimeValue(asset.mimeType);
	const ref = readPortableTextAssetRef(asset, provider);
	if (ref) {
		addRefOccurrence(occurrences, context, {
			fieldSlug,
			fieldPath: fieldPath(ref.key),
			referenceType,
			ref: buildMediaRef({
				id: ref.id,
				provider,
				mimeType,
				fallbackKind: kind
			})
		});
		return;
	}
	if (provider !== "local") return;
	const fileUrl = readPortableTextAssetFileUrl(asset, context.siteOrigin);
	if (!fileUrl) return;
	addRefOccurrence(occurrences, context, {
		fieldSlug,
		fieldPath: fieldPath(fileUrl.key),
		referenceType,
		ref: {
			mediaId: null,
			provider,
			providerAssetId: fileUrl.storageKey,
			mediaKind: mediaKindFromMime(mimeType) ?? kind,
			mimeType,
			storageKey: fileUrl.storageKey
		}
	});
}
function addLinkOccurrence(occurrences, context, fieldSlug, fieldPath, value, occurrenceIndex = 0) {
	const storageKey = typeof value === "string" ? storageKeyFromLocalMediaFileUrl(value, context.siteOrigin) : null;
	if (!storageKey) return;
	addRefOccurrence(occurrences, context, {
		fieldSlug,
		fieldPath,
		occurrenceIndex,
		referenceType: "link",
		ref: {
			mediaId: null,
			provider: "local",
			providerAssetId: storageKey,
			storageKey,
			mediaKind: null,
			mimeType: null
		}
	});
}
function addOccurrence(occurrences, context, input) {
	const ref = readMediaRef(input.value, input.fallbackKind);
	if (!ref) return;
	addRefOccurrence(occurrences, context, {
		fieldSlug: input.fieldSlug,
		fieldPath: input.fieldPath,
		referenceType: input.referenceType,
		ref
	});
}
function addRefOccurrence(occurrences, context, input) {
	if (!input.ref) return;
	const occurrence = {
		fieldSlug: input.fieldSlug,
		fieldPath: input.fieldPath,
		occurrenceIndex: input.occurrenceIndex ?? 0,
		referenceType: input.referenceType,
		mediaId: input.ref.mediaId,
		provider: input.ref.provider,
		providerAssetId: input.ref.providerAssetId,
		mediaKind: input.ref.mediaKind,
		mimeType: input.ref.mimeType,
		...input.ref.storageKey === void 0 ? {} : { storageKey: input.ref.storageKey }
	};
	const key = [
		occurrence.fieldSlug,
		occurrence.fieldPath,
		occurrence.occurrenceIndex,
		occurrence.referenceType,
		occurrence.provider,
		occurrence.providerAssetId,
		occurrence.mediaId ?? ""
	].join("\0");
	if (context.seen.has(key)) return;
	context.seen.add(key);
	occurrences.push(occurrence);
}
function readMediaRef(value, fallbackKind) {
	if (typeof value === "string") {
		const id = normalizeLocalMediaId(value);
		return id ? buildMediaRef({
			id,
			provider: "local",
			mimeType: null,
			fallbackKind
		}) : null;
	}
	if (!isRecord$2(value)) return null;
	const provider = normalizeProvider(value.provider);
	const id = provider === "local" ? normalizeLocalMediaId(value.id) : normalizeStableId(value.id);
	if (!id) return null;
	return buildMediaRef({
		id,
		provider,
		mimeType: normalizeMimeValue(value.mimeType),
		fallbackKind
	});
}
function buildMediaRef(input) {
	const provider = normalizeProvider(input.provider);
	if (provider === "external") return null;
	return {
		mediaId: provider === "local" ? input.id : null,
		provider,
		providerAssetId: input.id,
		mediaKind: mediaKindFromMime(input.mimeType) ?? input.fallbackKind,
		mimeType: input.mimeType
	};
}
function readPortableTextAssetRef(asset, provider) {
	const normalizeId = provider === "local" ? normalizeLocalMediaId : normalizeStableId;
	const ref = normalizeId(asset._ref);
	if (ref) return {
		key: "_ref",
		id: ref
	};
	const id = normalizeId(asset.id);
	if (id) return {
		key: "id",
		id
	};
	return null;
}
/**
* The storage key of an asset that names a local file by its URL instead of
* its media id, as Markdown images and URL-only blocks do.
*/
function readPortableTextAssetFileUrl(asset, siteOrigin) {
	for (const key of ["_ref", "url"]) {
		const value = asset[key];
		const storageKey = typeof value === "string" ? storageKeyFromLocalMediaFileUrl(value, siteOrigin) : null;
		if (storageKey) return {
			key,
			storageKey
		};
	}
	return null;
}
function normalizeProvider(value) {
	return readString$1(value)?.trim() || "local";
}
function normalizeLocalMediaId(value) {
	const id = normalizeStableId(value);
	if (!id) return null;
	return id.includes("/") ? null : id;
}
function normalizeStableId(value) {
	if (typeof value !== "string") return null;
	const trimmed = value.trim();
	if (!trimmed) return null;
	if (URL_LIKE_RE.test(trimmed)) return null;
	if (trimmed.startsWith("/_emdash/api/media/file/")) return null;
	return trimmed;
}
function normalizeMimeValue(value) {
	if (typeof value !== "string") return null;
	const normalized = normalizeMime(value);
	return normalized.includes("/") ? normalized : null;
}
function mediaKindFromMime(mimeType) {
	if (!mimeType) return null;
	if (mimeType.startsWith("image/")) return "image";
	if (mimeType.startsWith("video/")) return "video";
	if (mimeType.startsWith("audio/")) return "audio";
	if (mimeType.startsWith("font/") || mimeType.startsWith("application/font-")) return "font";
	if (mimeType.startsWith("text/")) return "text";
	if (isDocumentMime(mimeType)) return "document";
	if (isArchiveMime(mimeType)) return "archive";
	return "other";
}
function isDocumentMime(mimeType) {
	return mimeType === "application/pdf" || mimeType === "application/msword" || mimeType === "application/rtf" || mimeType === "application/vnd.ms-excel" || mimeType === "application/vnd.ms-powerpoint" || mimeType.startsWith("application/vnd.openxmlformats-officedocument.");
}
function isArchiveMime(mimeType) {
	return mimeType === "application/zip" || mimeType === "application/gzip" || mimeType === "application/x-tar" || mimeType === "application/x-7z-compressed" || mimeType === "application/x-rar-compressed" || mimeType === "application/vnd.rar";
}
function readString$1(value) {
	return typeof value === "string" ? value : null;
}
function isRecord$2(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
var MEDIA_USAGE_CONTENT_SOURCE_VARIANTS = ["columns", "draft_overlay"];
function buildContentMediaUsageSourceKey(input) {
	if (input.collectionId) return `content:${input.collectionId}:${input.contentId}:${input.sourceVariant}`;
	return `content:${input.collectionSlug}:${input.contentId}:${input.sourceVariant}`;
}
var CONTENT_COLLECTION_ID_RESULT = "__emdash_media_usage_collection_id";
async function resolveContentMediaUsageOrigin(db) {
	let config;
	try {
		config = (await import("./config_pW513pQK.mjs")).default;
	} catch {}
	return loadSiteOrigin(db, config);
}
var CONTENT_SYSTEM_COLUMNS = [
	"id",
	"slug",
	"status",
	"created_at",
	"updated_at",
	"published_at",
	"scheduled_at",
	"deleted_at",
	"version",
	"live_revision_id",
	"draft_revision_id",
	"locale",
	"translation_group"
];
async function loadContentMediaUsageSnapshots(db, collectionSlug, contentId, fieldDiscovery, options = {}) {
	return (await loadContentMediaUsageSnapshotsBatch(db, collectionSlug, [contentId], fieldDiscovery, options)).get(contentId) ?? {
		success: false,
		error: "CONTENT_NOT_FOUND"
	};
}
async function loadContentMediaUsageSnapshotsBatch(db, collectionSlug, contentIds, fieldDiscovery, options = {}, control = {}) {
	validateIdentifier(collectionSlug, "collection slug");
	if (options.identityVersion !== void 0 && !options.collectionId) throw new Error("Canonical media usage snapshots require a collection identity");
	const siteOrigin = await resolveContentMediaUsageOrigin(db);
	const discovery = fieldDiscovery ?? await loadContentMediaUsageFields(db, collectionSlug);
	const rows = await loadContentRows(db, collectionSlug, contentIds, [...discovery.extractionFields.map((field) => field.slug), ...discovery.displayFieldSlugs], options.collectionId);
	const revisions = await loadRevisionRows(db, Array.from(rows.values(), (row) => readNullableString(row.draft_revision_id)).filter((revisionId) => revisionId !== null));
	const prepared = /* @__PURE__ */ new Map();
	for (const contentId of new Set(contentIds)) {
		const row = rows.get(contentId);
		if (!row) {
			prepared.set(contentId, { result: {
				success: false,
				error: "CONTENT_NOT_FOUND"
			} });
			continue;
		}
		try {
			prepared.set(contentId, { result: prepareContentMediaUsageSnapshots(row, collectionSlug, discovery, options, revisions, siteOrigin) });
		} catch (error) {
			prepared.set(contentId, { error });
		}
	}
	const mediaIdsByStorageKey = await loadMediaIdsByStorageKey(db, prepared.values());
	const results = /* @__PURE__ */ new Map();
	let occurrenceCount = 0;
	let projectionBytes = 0;
	for (const [contentId, outcome] of prepared) {
		if (control.shouldContinue && !control.shouldContinue()) break;
		if (!outcome.result) throw outcome.error;
		const result = await finalizeContentMediaUsageSnapshots(outcome.result, discovery, mediaIdsByStorageKey);
		const snapshots = result.success ? result.snapshots : result.snapshots ?? [];
		const itemOccurrenceCount = snapshots.reduce((total, snapshot) => total + snapshot.occurrences.length, 0);
		const itemProjectionBytes = snapshots.reduce((total, snapshot) => total + snapshot.projectionByteLength, 0);
		if (results.size > 0 && (control.maxOccurrenceCount !== void 0 && occurrenceCount + itemOccurrenceCount > control.maxOccurrenceCount || control.maxProjectionBytes !== void 0 && projectionBytes + itemProjectionBytes > control.maxProjectionBytes)) break;
		results.set(contentId, result);
		occurrenceCount += itemOccurrenceCount;
		projectionBytes += itemProjectionBytes;
	}
	return results;
}
function prepareContentMediaUsageSnapshots(row, collectionSlug, discovery, options, revisions, siteOrigin) {
	const collectionId = readString(row[CONTENT_COLLECTION_ID_RESULT]);
	if (!collectionId) throw new Error("Media usage snapshot query did not return a collection identity");
	const columnsData = projectData(row, discovery.extractionFields.map((field) => field.slug));
	const displayData = projectRawData(row, discovery.displayFieldSlugs);
	const occurrences = extractMediaUsageOccurrences({
		fields: discovery.extractionFields,
		data: columnsData,
		siteOrigin
	});
	const columnsRevisionId = readNullableString(row.live_revision_id);
	const snapshots = [{
		collectionId,
		source: buildContentSource({
			collectionId: options.collectionId,
			collectionSlug,
			identityVersion: options.identityVersion,
			row,
			displayData,
			sourceVariant: "columns",
			revisionId: columnsRevisionId
		}),
		occurrences
	}];
	const draftRevisionId = readNullableString(row.draft_revision_id);
	if (draftRevisionId) {
		const attemptedDraftSource = buildContentSource({
			collectionId: options.collectionId,
			collectionSlug,
			identityVersion: options.identityVersion,
			row,
			displayData,
			sourceVariant: "draft_overlay",
			revisionId: draftRevisionId
		});
		const revisionResult = revisions.get(draftRevisionId);
		if (!revisionResult) return {
			success: false,
			error: "DRAFT_REVISION_NOT_FOUND",
			source: attemptedDraftSource,
			snapshots
		};
		if (!revisionResult.success) return {
			success: false,
			error: "DRAFT_REVISION_INVALID",
			source: attemptedDraftSource,
			snapshots
		};
		const revision = revisionResult.revision;
		if (revision.collection !== collectionSlug || revision.entryId !== row.id) return {
			success: false,
			error: "DRAFT_REVISION_MISMATCH",
			source: attemptedDraftSource,
			snapshots
		};
		const revisionData = stripRevisionMetadata(revision.data);
		const draftOverlayData = {
			...columnsData,
			...revisionData
		};
		const draftDisplayData = {
			...displayData,
			...projectPresentData(revisionData, discovery.displayFieldSlugs)
		};
		const stagedSlug = readStagedSlug(revision.data);
		const draftContentSlug = stagedSlug !== void 0 ? stagedSlug : readNullableString(row.slug);
		const draftOccurrences = extractMediaUsageOccurrences({
			fields: discovery.extractionFields,
			data: draftOverlayData,
			siteOrigin
		});
		const draftSource = buildContentSource({
			collectionId: options.collectionId,
			collectionSlug,
			identityVersion: options.identityVersion,
			row,
			displayData: draftDisplayData,
			sourceVariant: "draft_overlay",
			revisionId: draftRevisionId,
			contentSlug: draftContentSlug
		});
		snapshots.push({
			collectionId,
			source: draftSource,
			occurrences: draftOccurrences
		});
	}
	return {
		success: true,
		snapshots
	};
}
async function finalizeContentMediaUsageSnapshots(prepared, discovery, mediaIdsByStorageKey) {
	const snapshots = [];
	for (const snapshot of prepared.snapshots ?? []) {
		const occurrences = resolveLocalFileOccurrences(snapshot.occurrences, mediaIdsByStorageKey);
		const projection = await buildMediaUsageProjectionFingerprint({
			collectionId: snapshot.collectionId,
			source: snapshot.source,
			occurrences,
			extractionFields: discovery.extractionFields
		});
		snapshot.source.sourceFingerprint = projection.fingerprint;
		snapshots.push({
			source: snapshot.source,
			occurrences,
			fields: discovery.extractionFields,
			projectionByteLength: projection.byteLength
		});
	}
	if (prepared.success) return {
		success: true,
		snapshots
	};
	return {
		success: false,
		error: prepared.error,
		...prepared.source ? { source: prepared.source } : {},
		...prepared.snapshots ? { snapshots } : {}
	};
}
/** Files named by URL count as uses of the media item stored under that key, if there is one. */
function resolveLocalFileOccurrences(occurrences, mediaIdsByStorageKey) {
	return occurrences.flatMap(({ storageKey, ...occurrence }) => {
		if (storageKey === void 0) return [occurrence];
		const mediaId = mediaIdsByStorageKey.get(storageKey);
		return mediaId ? [{
			...occurrence,
			mediaId,
			providerAssetId: mediaId
		}] : [];
	});
}
async function loadMediaIdsByStorageKey(db, outcomes) {
	const storageKeys = /* @__PURE__ */ new Set();
	for (const outcome of outcomes) for (const snapshot of outcome.result?.snapshots ?? []) for (const occurrence of snapshot.occurrences) if (occurrence.storageKey !== void 0) storageKeys.add(occurrence.storageKey);
	if (storageKeys.size === 0) return /* @__PURE__ */ new Map();
	return new MediaRepository(db).findIdsByStorageKeys([...storageKeys]);
}
async function loadContentRows(db, collectionSlug, contentIds, fieldSlugs, expectedCollectionId) {
	const tableName = getContentTableName(collectionSlug);
	const columnRefs = uniqueColumns([...CONTENT_SYSTEM_COLUMNS, ...fieldSlugs]).map((column) => sql.ref(`content.${column}`));
	const rows = /* @__PURE__ */ new Map();
	const uniqueContentIds = [...new Set(contentIds)];
	if (uniqueContentIds.length === 0) return rows;
	const result = await sql`
		WITH requested AS (${jsonTextValues(db, uniqueContentIds)})
		SELECT
			${sql.join(columnRefs, sql`, `)},
			collection.id AS __emdash_media_usage_collection_id
		FROM ${sql.ref(tableName)} AS content
		INNER JOIN requested ON requested.value = content.id
		INNER JOIN _emdash_collections AS collection
			ON collection.slug = ${collectionSlug}
			${expectedCollectionId ? sql`AND collection.id = ${expectedCollectionId}` : sql``}
	`.execute(db);
	for (const row of result.rows) {
		const contentId = readString(row.id);
		if (contentId) rows.set(contentId, row);
	}
	return rows;
}
async function loadRevisionRows(db, revisionIds) {
	const revisions = /* @__PURE__ */ new Map();
	const uniqueRevisionIds = [...new Set(revisionIds)];
	if (uniqueRevisionIds.length === 0) return revisions;
	const rows = await sql`
		WITH requested AS (${jsonTextValues(db, uniqueRevisionIds)})
		SELECT revision.id, revision.collection, revision.entry_id, revision.data
		FROM revisions AS revision
		INNER JOIN requested ON requested.value = revision.id
	`.execute(db);
	for (const row of rows.rows) {
		const data = parseRevisionData(row.data);
		revisions.set(row.id, data ? {
			success: true,
			revision: {
				id: row.id,
				collection: row.collection,
				entryId: row.entry_id,
				data
			}
		} : { success: false });
	}
	return revisions;
}
function buildContentSource(input) {
	const { collectionId, collectionSlug, identityVersion, row, displayData, sourceVariant, revisionId } = input;
	const contentId = readString(row.id) ?? "";
	const contentSlug = input.contentSlug !== void 0 ? input.contentSlug : readNullableString(row.slug);
	return {
		sourceKey: buildContentMediaUsageSourceKey({
			collectionId,
			collectionSlug,
			contentId,
			sourceVariant
		}),
		sourceType: "content",
		collectionId,
		collectionSlug,
		contentId,
		sourceVariant,
		locale: readNullableString(row.locale),
		translationGroup: readNullableString(row.translation_group),
		contentSlug,
		contentTitle: deriveContentTitle(displayData, contentSlug, contentId),
		contentStatus: readNullableString(row.status),
		contentScheduledAt: readNullableString(row.scheduled_at),
		contentDeletedAt: readNullableString(row.deleted_at),
		revisionId,
		schemaVersion: 2,
		sourceUpdatedAt: readNullableString(row.updated_at),
		sourceVersion: readNumber(row.version),
		identityVersion
	};
}
function projectData(row, fieldSlugs) {
	const data = {};
	for (const fieldSlug of fieldSlugs) data[fieldSlug] = deserializeValue(row[fieldSlug] ?? null);
	return data;
}
function projectRawData(row, fieldSlugs) {
	const data = {};
	for (const fieldSlug of fieldSlugs) data[fieldSlug] = row[fieldSlug] ?? null;
	return data;
}
function projectPresentData(row, fieldSlugs) {
	const data = {};
	for (const fieldSlug of fieldSlugs) if (Object.hasOwn(row, fieldSlug)) data[fieldSlug] = row[fieldSlug];
	return data;
}
function uniqueColumns(columns) {
	const unique = [...new Set(columns)];
	for (const column of unique) validateIdentifier(column, "content media usage column");
	return unique;
}
function getContentTableName(collectionSlug) {
	validateIdentifier(collectionSlug, "collection slug");
	return `ec_${collectionSlug}`;
}
function deserializeValue(value) {
	if (typeof value === "string" && (value.startsWith("{") || value.startsWith("["))) try {
		return JSON.parse(value);
	} catch {
		return value;
	}
	return value;
}
function parseRevisionData(value) {
	if (typeof value === "string") try {
		const parsed = JSON.parse(value);
		return isRecord$1(parsed) ? parsed : null;
	} catch {
		return null;
	}
	return isRecord$1(value) ? value : null;
}
function stripRevisionMetadata(data) {
	const stripped = {};
	for (const [key, value] of Object.entries(data)) if (!key.startsWith("_")) stripped[key] = value;
	return stripped;
}
function deriveContentTitle(displayData, contentSlug, contentId) {
	for (const fieldSlug of ["title", "name"]) {
		const value = displayData[fieldSlug];
		if (typeof value === "string" && value.trim()) return value;
	}
	return contentSlug ?? contentId;
}
function readString(value) {
	return typeof value === "string" ? value : null;
}
function readNullableString(value) {
	return value === null || value === void 0 ? null : readString(value);
}
function readNumber(value) {
	if (typeof value === "number" && Number.isFinite(value)) return value;
	if (typeof value === "bigint") return Number(value);
	if (typeof value === "string" && value) {
		const parsed = Number(value);
		return Number.isFinite(parsed) ? parsed : null;
	}
	return null;
}
function isRecord$1(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
var CONTENT_USAGE_REFRESH_MAX_ATTEMPTS = 2;
var MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS = Object.freeze({
	maxOccurrenceMutationUnitsPerClaim: 500,
	maxProjectionMutationBytesPerVariant: 2e6,
	maxProjectionMutationBytesPerClaim: 4e6,
	maxOccurrenceMutationUnitsPerBatch: 5e4,
	maxProjectionMutationBytesPerBatch: 16e6
});
var ZERO_RESULT = {
	success: true,
	refreshedSourceCount: 0,
	deletedSourceCount: 0,
	failedSourceCount: 0
};
function createContentMediaUsageAdmissionBudget(limits = {}) {
	return {
		remainingOccurrenceMutationUnits: limits.maxOccurrenceMutationUnits ?? MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxOccurrenceMutationUnitsPerClaim,
		remainingProjectionMutationBytes: limits.maxProjectionMutationBytes ?? MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxProjectionMutationBytesPerClaim,
		hasReservedMutation: false
	};
}
async function planContentMediaUsageProjectionAdmission(repo, snapshots, observedSources, canonicalSourceKeys, budget) {
	const snapshotSourceKeys = new Set(snapshots.map((snapshot) => snapshot.source.sourceKey));
	const absentSources = canonicalSourceKeys.filter((sourceKey) => !snapshotSourceKeys.has(sourceKey)).map((sourceKey) => observedSources.get(sourceKey)).filter((source) => source !== void 0);
	let deletionOccurrenceUnits = 0;
	let deletionBytes = 0;
	let largestDeletionBytes = 0;
	for (const source of absentSources) {
		const measurement = await repo.measureSourceGenerationDeletion(source.sourceKey, source.currentGeneration, MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxOccurrenceMutationUnitsPerClaim);
		if (measurement.exceedsOccurrenceLimit) return budget.hasReservedMutation ? { outcome: "claim_budget_deferred" } : { outcome: "intrinsic_resource_limit" };
		deletionOccurrenceUnits += measurement.occurrenceCount;
		const sourceDeletionBytes = storedMediaUsageSourceByteLength(source) + measurement.occurrenceBytes * 2;
		deletionBytes += sourceDeletionBytes;
		largestDeletionBytes = Math.max(largestDeletionBytes, sourceDeletionBytes);
	}
	const noOpSourceKeys = /* @__PURE__ */ new Set();
	let cost = projectionAdmissionCost(snapshots, noOpSourceKeys, deletionOccurrenceUnits, deletionBytes, largestDeletionBytes);
	if (exceedsProjectionAdmissionLimits(cost)) {
		for (const snapshot of snapshots) {
			const expectedSource = observedSources.get(snapshot.source.sourceKey);
			if (expectedSource && await repo.projectionMatchesExpectedSource(snapshot.source, expectedSource)) noOpSourceKeys.add(snapshot.source.sourceKey);
		}
		cost = projectionAdmissionCost(snapshots, noOpSourceKeys, deletionOccurrenceUnits, deletionBytes, largestDeletionBytes);
	}
	if (exceedsProjectionAdmissionLimits(cost)) return budget.hasReservedMutation ? { outcome: "claim_budget_deferred" } : { outcome: "intrinsic_resource_limit" };
	if (cost.occurrenceMutationUnits > budget.remainingOccurrenceMutationUnits || cost.projectionMutationBytes > budget.remainingProjectionMutationBytes) return { outcome: "claim_budget_deferred" };
	budget.remainingOccurrenceMutationUnits -= cost.occurrenceMutationUnits;
	budget.remainingProjectionMutationBytes -= cost.projectionMutationBytes;
	if (cost.occurrenceMutationUnits > 0 || cost.projectionMutationBytes > 0) budget.hasReservedMutation = true;
	return {
		outcome: "admitted",
		noOpSourceKeys,
		absentSources,
		...cost
	};
}
function projectionAdmissionCost(snapshots, noOpSourceKeys, deletionOccurrenceUnits, deletionBytes, largestDeletionBytes) {
	return snapshots.reduce((cost, snapshot) => {
		if (noOpSourceKeys.has(snapshot.source.sourceKey)) return cost;
		cost.occurrenceMutationUnits += snapshot.occurrences.length;
		cost.projectionMutationBytes += snapshot.projectionByteLength;
		cost.largestProjectionMutationBytes = Math.max(cost.largestProjectionMutationBytes, snapshot.projectionByteLength);
		return cost;
	}, {
		occurrenceMutationUnits: deletionOccurrenceUnits,
		projectionMutationBytes: deletionBytes,
		largestProjectionMutationBytes: largestDeletionBytes
	});
}
function exceedsProjectionAdmissionLimits(cost) {
	return cost.occurrenceMutationUnits > MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxOccurrenceMutationUnitsPerClaim || cost.largestProjectionMutationBytes > MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxProjectionMutationBytesPerVariant || cost.projectionMutationBytes > MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxProjectionMutationBytesPerClaim;
}
function storedMediaUsageSourceByteLength(source) {
	return new TextEncoder().encode(JSON.stringify(source)).byteLength;
}
async function refreshContentMediaUsage(db, collectionSlug, contentId) {
	validateIdentifier(collectionSlug, "collection slug");
	return withContentUsageCollectionLock(collectionSlug, () => withContentUsageLock(collectionSlug, contentId, () => refreshContentMediaUsageUnlocked(db, collectionSlug, contentId, {})));
}
async function refreshContentMediaUsageForWorkBatch(db, items, options = {}) {
	const results = /* @__PURE__ */ new Map();
	const batchBudget = createContentMediaUsageAdmissionBudget({
		maxOccurrenceMutationUnits: MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxOccurrenceMutationUnitsPerBatch,
		maxProjectionMutationBytes: MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxProjectionMutationBytesPerBatch
	});
	const collections = /* @__PURE__ */ new Map();
	for (const item of items) {
		const key = `${item.collectionId}\u0000${item.collectionSlug}`;
		const collectionItems = collections.get(key) ?? [];
		collectionItems.push(item);
		collections.set(key, collectionItems);
	}
	for (const collectionItems of collections.values()) {
		if (options.shouldContinue && !options.shouldContinue()) break;
		const first = collectionItems[0];
		if (!first) continue;
		validateIdentifier(first.collectionSlug, "collection slug");
		if (!first.collectionId) throw new Error("Durable media usage work requires a collection identity");
		const refreshCollection = async () => {
			const fieldDiscovery = await loadContentMediaUsageFields(db, first.collectionSlug, first.collectionId);
			const sourceKeys = collectionItems.flatMap((item) => contentSourceKeys(item.collectionSlug, item.contentId, item.collectionId));
			const repo = new MediaUsageRepository(db);
			const observedSources = await repo.findSources(sourceKeys);
			const snapshots = await loadContentMediaUsageSnapshotsBatch(db, first.collectionSlug, collectionItems.map((item) => item.contentId), fieldDiscovery, {
				collectionId: first.collectionId,
				identityVersion: 1
			}, {
				shouldContinue: options.shouldContinue,
				maxOccurrenceCount: MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxOccurrenceMutationUnitsPerBatch,
				maxProjectionBytes: MEDIA_USAGE_PROJECTION_ADMISSION_LIMITS.maxProjectionMutationBytesPerBatch
			});
			const newSourceProjections = [];
			const newSourceKeys = /* @__PURE__ */ new Map();
			const existingSourceProjections = [];
			const unchangedSourceProjections = [];
			const existingSourceKeys = /* @__PURE__ */ new Map();
			for (const item of collectionItems) {
				if (options.shouldContinue && !options.shouldContinue()) break;
				const snapshotsResult = snapshots.get(item.contentId);
				const itemSourceKeys = contentSourceKeys(item.collectionSlug, item.contentId, item.collectionId);
				if (!snapshotsResult?.success) continue;
				const snapshotsByKey = new Map(snapshotsResult.snapshots.map((snapshot) => [snapshot.source.sourceKey, snapshot]));
				const existing = itemSourceKeys.map((sourceKey) => observedSources.get(sourceKey)).filter((source) => source !== void 0);
				const allNew = existing.length === 0;
				const allExisting = existing.length === snapshotsResult.snapshots.length && existing.every((source) => snapshotsByKey.has(source.sourceKey));
				if (!allNew && !allExisting) continue;
				const admission = await planContentMediaUsageProjectionAdmission(repo, snapshotsResult.snapshots, observedSources, itemSourceKeys, batchBudget);
				if (admission.outcome === "claim_budget_deferred") break;
				if (admission.outcome !== "admitted") {
					results.set(contentRefreshKey(item.collectionId, item.contentId), admissionFailureResult(admission.outcome));
					continue;
				}
				const key = contentRefreshKey(item.collectionId, item.contentId);
				if (allNew) {
					newSourceProjections.push(...snapshotsResult.snapshots.map((snapshot) => ({
						source: snapshot.source,
						occurrences: snapshot.occurrences
					})));
					newSourceKeys.set(key, snapshotsResult.snapshots.map((snapshot) => snapshot.source.sourceKey));
					continue;
				}
				const changed = [];
				const unchanged = [];
				for (const snapshot of snapshotsResult.snapshots) {
					const expectedSource = observedSources.get(snapshot.source.sourceKey);
					if (!expectedSource) continue;
					if (expectedSource.sourceFingerprint === snapshot.source.sourceFingerprint && expectedSource.sourceCompleteness === (snapshot.source.sourceCompleteness ?? "complete") && expectedSource.lastErrorCode === null) {
						unchanged.push(snapshot.source.sourceKey);
						unchangedSourceProjections.push({
							source: snapshot.source,
							occurrences: snapshot.occurrences,
							expectedSource
						});
						continue;
					}
					changed.push(snapshot.source.sourceKey);
					existingSourceProjections.push({
						source: snapshot.source,
						occurrences: snapshot.occurrences,
						expectedSource
					});
				}
				existingSourceKeys.set(key, {
					allCount: snapshotsResult.snapshots.length,
					changed,
					unchanged
				});
			}
			const insertedSourceKeys = await repo.replaceNewSourcesBatch(newSourceProjections);
			const replacedSourceKeys = await repo.replaceExistingSourcesBatch(existingSourceProjections);
			const matchedSourceKeys = await repo.matchingExistingSourcesBatch(unchangedSourceProjections);
			for (const [key, expectedSourceKeys] of newSourceKeys) results.set(key, expectedSourceKeys.every((sourceKey) => insertedSourceKeys.has(sourceKey)) ? {
				success: true,
				refreshedSourceCount: expectedSourceKeys.length,
				deletedSourceCount: 0,
				failedSourceCount: 0
			} : generationConflictResult({
				refreshedSourceCount: 0,
				deletedSourceCount: 0
			}));
			for (const [key, expected] of existingSourceKeys) results.set(key, expected.changed.every((sourceKey) => replacedSourceKeys.has(sourceKey)) && expected.unchanged.every((sourceKey) => matchedSourceKeys.has(sourceKey)) ? {
				success: true,
				refreshedSourceCount: expected.allCount,
				deletedSourceCount: 0,
				failedSourceCount: 0
			} : generationConflictResult({
				refreshedSourceCount: 0,
				deletedSourceCount: 0
			}));
			for (const item of collectionItems) {
				if (options.shouldContinue && !options.shouldContinue()) break;
				const key = contentRefreshKey(item.collectionId, item.contentId);
				if (!snapshots.has(item.contentId)) continue;
				if (results.has(key)) continue;
				const result = await withContentUsageLock(item.collectionSlug, item.contentId, () => refreshContentMediaUsageUnlocked(db, item.collectionSlug, item.contentId, {
					collectionId: item.collectionId,
					durableWork: true,
					fieldDiscovery,
					observedSources,
					snapshotsResult: snapshots.get(item.contentId)
				}));
				results.set(key, result);
			}
		};
		await (options.collectionLocked ? refreshCollection() : withContentUsageCollectionLock(first.collectionSlug, refreshCollection));
	}
	return results;
}
async function refreshContentMediaUsageUnlocked(db, collectionSlug, contentId, options) {
	try {
		let conflictResult = null;
		if (options.durableWork) options.admissionBudget = createContentMediaUsageAdmissionBudget();
		for (let attempt = 0; attempt < CONTENT_USAGE_REFRESH_MAX_ATTEMPTS; attempt++) {
			const result = await refreshContentMediaUsageAttempt(db, collectionSlug, contentId, options);
			if (result.errorCode !== "CONTENT_USAGE_GENERATION_CONFLICT") return result;
			conflictResult = result;
			if (options.admissionBudget?.hasReservedMutation) break;
		}
		if (options.durableWork) return generationConflictResult({
			refreshedSourceCount: conflictResult?.refreshedSourceCount ?? 0,
			deletedSourceCount: conflictResult?.deletedSourceCount ?? 0
		});
		return markGenerationConflict(db, collectionSlug, {
			refreshedSourceCount: conflictResult?.refreshedSourceCount ?? 0,
			deletedSourceCount: conflictResult?.deletedSourceCount ?? 0
		});
	} catch (error) {
		console.error(`[media-usage] Failed to refresh ${collectionSlug}/${contentId}:`, error);
		if (!options.durableWork) await markContentMediaUsageCollectionStaleSafely(db, collectionSlug, "CONTENT_USAGE_REFRESH_ERROR");
		return {
			success: false,
			refreshedSourceCount: 0,
			deletedSourceCount: 0,
			failedSourceCount: 0,
			errorCode: "CONTENT_USAGE_REFRESH_ERROR"
		};
	}
}
async function refreshContentMediaUsageAttempt(db, collectionSlug, contentId, options) {
	const repo = new MediaUsageRepository(db);
	const canonicalSourceKeys = contentSourceKeys(collectionSlug, contentId, options.collectionId);
	const observedSources = options.observedSources ?? await repo.findSources(canonicalSourceKeys);
	const snapshotsResult = options.snapshotsResult ?? await loadContentMediaUsageSnapshots(db, collectionSlug, contentId, options.fieldDiscovery, options.collectionId ? {
		collectionId: options.collectionId,
		identityVersion: 1
	} : void 0);
	if (!snapshotsResult.success) {
		if (snapshotsResult.error === "CONTENT_NOT_FOUND" && options.collectionId) {
			if (!options.admissionBudget) throw new Error("Durable media usage work requires an admission budget");
			const admission = await planContentMediaUsageProjectionAdmission(repo, [], observedSources, canonicalSourceKeys, options.admissionBudget);
			if (admission.outcome !== "admitted") return admissionFailureResult(admission.outcome);
			return deleteCanonicalContentSourcesIfAbsent(repo, admission.absentSources, collectionSlug, contentId);
		}
		if (snapshotsResult.error === "CONTENT_NOT_FOUND" && !await contentCollectionExists(db, collectionSlug)) {
			const deletedSourceCount = await repo.deleteContentSources(collectionSlug, contentId);
			return {
				...ZERO_RESULT,
				deletedSourceCount
			};
		}
		return options.durableWork ? snapshotFailureResult(snapshotsResult) : markSnapshotFailure(db, collectionSlug, snapshotsResult);
	}
	if (!options.collectionId && !await contentCollectionExists(db, collectionSlug)) {
		const deletedSourceCount = await repo.deleteContentSources(collectionSlug, contentId);
		return {
			...ZERO_RESULT,
			deletedSourceCount
		};
	}
	const admission = options.admissionBudget ? await planContentMediaUsageProjectionAdmission(repo, snapshotsResult.snapshots, observedSources, canonicalSourceKeys, options.admissionBudget) : null;
	if (admission && admission.outcome !== "admitted") return admissionFailureResult(admission.outcome);
	let refreshedSourceCount = 0;
	for (const snapshot of snapshotsResult.snapshots) {
		if (admission?.outcome === "admitted" && admission.noOpSourceKeys.has(snapshot.source.sourceKey)) {
			refreshedSourceCount++;
			continue;
		}
		const result = await repo.replaceSourceIfMatching(snapshot.source, snapshot.occurrences, observedSources.get(snapshot.source.sourceKey) ?? null);
		if (result.unchanged) {
			refreshedSourceCount++;
			continue;
		}
		if (!result.replaced) return generationConflictResult({
			refreshedSourceCount,
			deletedSourceCount: 0
		});
		refreshedSourceCount++;
	}
	if (!options.collectionId && !await contentCollectionExists(db, collectionSlug)) {
		const deletedSourceCount = await repo.deleteContentSources(collectionSlug, contentId);
		return {
			...ZERO_RESULT,
			deletedSourceCount
		};
	}
	const expectedSourceKeys = new Set(snapshotsResult.snapshots.map((snapshot) => snapshot.source.sourceKey));
	const absentSources = admission?.outcome === "admitted" ? admission.absentSources : canonicalSourceKeys.filter((sourceKey) => !expectedSourceKeys.has(sourceKey)).map((sourceKey) => observedSources.get(sourceKey)).filter((source) => source !== void 0);
	let deletedSourceCount = 0;
	for (const expectedSource of absentSources) {
		const result = await repo.deleteSourceIfMatching(expectedSource.sourceKey, expectedSource);
		if (result.deleted) {
			deletedSourceCount++;
			continue;
		}
		if (result.source) return generationConflictResult({
			refreshedSourceCount,
			deletedSourceCount
		});
	}
	return {
		success: true,
		refreshedSourceCount,
		deletedSourceCount,
		failedSourceCount: 0
	};
}
function contentRefreshKey(collectionId, contentId) {
	return `${collectionId}\u0000${contentId}`;
}
function contentSourceKeys(collectionSlug, contentId, collectionId) {
	return MEDIA_USAGE_CONTENT_SOURCE_VARIANTS.map((sourceVariant) => buildContentMediaUsageSourceKey({
		collectionId,
		collectionSlug,
		contentId,
		sourceVariant
	}));
}
function admissionFailureResult(outcome) {
	return {
		...generationConflictResult({
			refreshedSourceCount: 0,
			deletedSourceCount: 0
		}),
		errorCode: outcome === "intrinsic_resource_limit" ? "CONTENT_USAGE_RESOURCE_LIMIT" : "CONTENT_USAGE_GENERATION_CONFLICT"
	};
}
async function markGenerationConflict(db, collectionSlug, counts) {
	await markContentMediaUsageCollectionStaleSafely(db, collectionSlug, "CONTENT_USAGE_GENERATION_CONFLICT");
	return {
		success: false,
		refreshedSourceCount: counts.refreshedSourceCount,
		deletedSourceCount: counts.deletedSourceCount,
		failedSourceCount: 0,
		errorCode: "CONTENT_USAGE_GENERATION_CONFLICT"
	};
}
function generationConflictResult(counts) {
	return {
		success: false,
		refreshedSourceCount: counts.refreshedSourceCount,
		deletedSourceCount: counts.deletedSourceCount,
		failedSourceCount: 0,
		errorCode: "CONTENT_USAGE_GENERATION_CONFLICT"
	};
}
async function contentCollectionExists(db, collectionSlug, collectionId) {
	let query = db.selectFrom("_emdash_collections").select("id").where("slug", "=", collectionSlug);
	if (collectionId) query = query.where("id", "=", collectionId);
	return await query.executeTakeFirst() !== void 0;
}
async function deleteContentMediaUsage(db, collectionSlug, contentId) {
	validateIdentifier(collectionSlug, "collection slug");
	return withContentUsageCollectionLock(collectionSlug, () => withContentUsageLock(collectionSlug, contentId, () => deleteContentMediaUsageUnlocked(db, collectionSlug, contentId)));
}
async function deleteContentMediaUsageUnlocked(db, collectionSlug, contentId) {
	try {
		const deletedSourceCount = await new MediaUsageRepository(db).deleteContentSources(collectionSlug, contentId);
		return {
			...ZERO_RESULT,
			deletedSourceCount
		};
	} catch (error) {
		console.error(`[media-usage] Failed to delete usage for ${collectionSlug}/${contentId}:`, error);
		await markContentMediaUsageCollectionStaleSafely(db, collectionSlug, "CONTENT_USAGE_DELETE_ERROR");
		return {
			success: false,
			refreshedSourceCount: 0,
			deletedSourceCount: 0,
			failedSourceCount: 0,
			errorCode: "CONTENT_USAGE_DELETE_ERROR"
		};
	}
}
async function deleteContentMediaUsageCollection(db, collectionSlug) {
	validateIdentifier(collectionSlug, "collection slug");
	return withContentUsageCollectionLock(collectionSlug, () => deleteContentMediaUsageCollectionUnlocked(db, collectionSlug));
}
async function deleteContentMediaUsageCollectionUnlocked(db, collectionSlug) {
	try {
		const repo = new MediaUsageRepository(db);
		const deletedSourceCount = await repo.deleteCollectionSources(collectionSlug);
		await repo.deleteIndexStatus({
			adapterId: CONTENT_MEDIA_USAGE_ADAPTER_ID,
			scopeType: CONTENT_MEDIA_USAGE_COLLECTION_SCOPE,
			scopeKey: collectionSlug
		});
		return {
			...ZERO_RESULT,
			deletedSourceCount
		};
	} catch (error) {
		console.error(`[media-usage] Failed to delete usage for collection ${collectionSlug}:`, error);
		try {
			await new MediaUsageRepository(db).deleteIndexStatus({
				adapterId: CONTENT_MEDIA_USAGE_ADAPTER_ID,
				scopeType: CONTENT_MEDIA_USAGE_COLLECTION_SCOPE,
				scopeKey: collectionSlug
			});
		} catch (statusError) {
			console.error(`[media-usage] Failed to clear usage status for deleted collection ${collectionSlug}:`, statusError);
		}
		return {
			success: false,
			refreshedSourceCount: 0,
			deletedSourceCount: 0,
			failedSourceCount: 0,
			errorCode: "CONTENT_USAGE_DELETE_ERROR"
		};
	}
}
async function refreshContentMediaUsageAfterWrite(db, collectionSlug, contentId) {
	const result = await refreshContentMediaUsage(db, collectionSlug, contentId);
	if (!result.success) console.error(`[media-usage] Usage refresh for ${collectionSlug}/${contentId} finished with ${result.errorCode}`);
}
async function findNonTranslatableSiblingContentIds(db, collectionSlug, updatedContentId, translationGroup, updatedData, options = {}) {
	if (!isI18nEnabled() || !updatedData || !translationGroup) return [];
	validateIdentifier(collectionSlug, "collection slug");
	const collection = await db.selectFrom("_emdash_collections").select("id").where("slug", "=", collectionSlug).executeTakeFirst();
	if (!collection) return [];
	const touchedNonTranslatableSlugs = (await db.selectFrom("_emdash_fields").select("slug").where("collection_id", "=", collection.id).where("translatable", "=", 0).execute()).filter((field) => options.absentAsCleared || field.slug in updatedData).map((field) => field.slug);
	if (touchedNonTranslatableSlugs.length === 0) return [];
	const usageFields = await loadContentMediaUsageFields(db, collectionSlug);
	const usageRelevantSlugs = /* @__PURE__ */ new Set([...usageFields.extractionFields.map((field) => field.slug), ...usageFields.displayFieldSlugs]);
	if (!touchedNonTranslatableSlugs.some((slug) => usageRelevantSlugs.has(slug))) return [];
	const tableName = `ec_${collectionSlug}`;
	return (await sql`
		SELECT id
		FROM ${sql.ref(tableName)}
		WHERE translation_group = ${translationGroup}
		AND id != ${updatedContentId}
		ORDER BY id ASC
	`.execute(db)).rows.map((row) => row.id);
}
async function markSnapshotFailure(db, collectionSlug, result) {
	const repo = new MediaUsageRepository(db);
	if (result.source) await repo.markSourceAttempted({
		...result.source,
		sourceCompleteness: "failed",
		lastErrorCode: result.error
	});
	await markContentMediaUsageCollectionStale(db, collectionSlug, result.error);
	return {
		success: false,
		refreshedSourceCount: 0,
		deletedSourceCount: 0,
		failedSourceCount: result.source ? 1 : 0,
		errorCode: result.error
	};
}
function snapshotFailureResult(result) {
	return {
		success: false,
		refreshedSourceCount: 0,
		deletedSourceCount: 0,
		failedSourceCount: result.source ? 1 : 0,
		errorCode: result.error
	};
}
async function deleteCanonicalContentSourcesIfAbsent(repo, observedSources, collectionSlug, contentId) {
	let deletedSourceCount = 0;
	for (const source of observedSources) {
		const result = await repo.deleteSourceIfMatchingContentAbsent(source.sourceKey, source, collectionSlug, contentId);
		if (result.deleted) {
			deletedSourceCount++;
			continue;
		}
		if (result.contentPresent || result.source) return generationConflictResult({
			refreshedSourceCount: 0,
			deletedSourceCount
		});
	}
	return {
		...ZERO_RESULT,
		deletedSourceCount
	};
}
var MEDIA_USAGE_COLLECTION_DELETION_LIMITS = Object.freeze({
	candidatesPerTick: 4,
	rowsPerBatch: 50,
	leaseDurationSeconds: 300,
	maxAttempts: 5,
	retryBaseSeconds: 30,
	retryMaxSeconds: 900
});
async function processDueMediaUsageCollectionDeletions(db) {
	const repository = new MediaUsageCollectionDeletionRepository(db);
	const candidates = await repository.findDue(MEDIA_USAGE_COLLECTION_DELETION_LIMITS.candidatesPerTick);
	if (candidates.length === 0) return {
		candidateCount: await repository.hasNonterminal() ? 1 : 0,
		claimedCount: 0,
		outcome: "idle"
	};
	let claim = null;
	for (const candidate of candidates) {
		claim = await repository.claim({
			collectionId: candidate.collectionId,
			phase: candidate.phase,
			leaseDurationSeconds: MEDIA_USAGE_COLLECTION_DELETION_LIMITS.leaseDurationSeconds
		});
		if (claim?.leaseToken) break;
	}
	if (!claim?.leaseToken) return {
		candidateCount: candidates.length,
		claimedCount: 0,
		outcome: "claim_lost"
	};
	return {
		candidateCount: candidates.length,
		claimedCount: 1,
		outcome: await runClaimedDeletion(db, repository, claim)
	};
}
/**
* Advance the given collection's deletion by one step. Returns `idle` when the
* deletion can't be claimed now: another request holds its lease, it is
* waiting out a retry, or it failed.
*/
async function processMediaUsageCollectionDeletion(db, deletion) {
	const repository = new MediaUsageCollectionDeletionRepository(db);
	const claim = await repository.claim({
		collectionId: deletion.collectionId,
		phase: deletion.phase,
		leaseDurationSeconds: MEDIA_USAGE_COLLECTION_DELETION_LIMITS.leaseDurationSeconds
	});
	if (!claim) return "idle";
	return runClaimedDeletion(db, repository, claim);
}
async function runClaimedDeletion(db, repository, claim) {
	try {
		const processed = await processClaimedDeletion(db, claim);
		if (!processed.finalized && !processed.released && !await repository.release(claim)) return "claim_lost";
		return processed.finalized ? "finalized" : "progress";
	} catch (error) {
		const terminal = claim.attemptCount + 1 >= MEDIA_USAGE_COLLECTION_DELETION_LIMITS.maxAttempts;
		if (!await repository.recordFailure({
			collectionId: claim.collectionId,
			leaseToken: claim.leaseToken,
			errorCode: "MEDIA_USAGE_COLLECTION_DELETION_FAILED",
			terminal,
			retryDelaySeconds: retryDelaySeconds$2(claim.attemptCount)
		})) return "claim_lost";
		console.error("[media-usage:collection-deletion] Processing failed:", error);
		return terminal ? "failed" : "retry";
	}
}
async function processClaimedDeletion(db, claim) {
	if (claim.phase === "fence" || claim.phase === "registry" || claim.phase === "table") {
		await deleteActivatedMediaUsageCollection(db, {
			collectionId: claim.collectionId,
			collectionSlug: claim.collectionSlug,
			forceDelete: claim.forceDelete
		}, {
			frontPhaseLimit: 1,
			claimed: claim
		});
		return {
			finalized: false,
			released: true
		};
	}
	if (claim.phase === "work") await processWorkBatch(db, claim);
	if (claim.phase === "sources") await processSourceBatch(db, claim);
	if (claim.phase === "status") await processStatus(db, claim);
	if (claim.phase === "finalize") {
		await finalizeDeletion(db, claim);
		return {
			finalized: true,
			released: true
		};
	}
	return {
		finalized: false,
		released: false
	};
}
async function processWorkBatch(db, claim) {
	await withTransaction(db, async (trx) => {
		const rows = await trx.selectFrom("_emdash_media_usage_work").select("content_id").where("collection_id", "=", claim.collectionId).$if(claim.workCursor !== null, (query) => query.where("content_id", ">", claim.workCursor)).orderBy("content_id", "asc").limit(MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch + 1).execute();
		const batch = rows.slice(0, MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch);
		if (batch.length > 0) await trx.deleteFrom("_emdash_media_usage_work").where("collection_id", "=", claim.collectionId).where("content_id", "in", batch.map((row) => row.content_id)).where(liveLeaseGuard(trx, claim)).execute();
		await updateDeletion(trx, claim, {
			phase: rows.length > MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch ? "work" : "sources",
			work_cursor: rows.length > MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch ? batch.at(-1).content_id : null
		});
	});
	return false;
}
async function processSourceBatch(db, claim) {
	await withTransaction(db, async (trx) => {
		let sourceKey = claim.sourceKey;
		if (!sourceKey) {
			const source = await trx.selectFrom("_emdash_media_usage_sources").select("source_key").where("source_type", "=", "content").where("collection_id", "=", claim.collectionId).orderBy("source_key", "asc").limit(1).executeTakeFirst();
			if (!source) {
				await updateDeletion(trx, claim, {
					phase: "status",
					source_key: null,
					occurrence_cursor: null
				});
				return;
			}
			sourceKey = source.source_key;
			await updateDeletion(trx, claim, {
				source_key: sourceKey,
				occurrence_cursor: null
			});
		}
		const occurrences = await trx.selectFrom("_emdash_media_usage").select("id").where("source_key", "=", sourceKey).$if(claim.occurrenceCursor !== null, (query) => query.where("id", ">", claim.occurrenceCursor)).orderBy("id", "asc").limit(MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch + 1).execute();
		const batch = occurrences.slice(0, MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch);
		if (batch.length > 0) await trx.deleteFrom("_emdash_media_usage").where("source_key", "=", sourceKey).where("id", "in", batch.map((row) => row.id)).where(liveLeaseGuard(trx, claim)).execute();
		if (occurrences.length > MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch) {
			await updateDeletion(trx, claim, {
				source_key: sourceKey,
				occurrence_cursor: batch.at(-1).id
			});
			return;
		}
		await trx.deleteFrom("_emdash_media_usage_sources").where("source_key", "=", sourceKey).where("source_type", "=", "content").where("collection_id", "=", claim.collectionId).where(liveLeaseGuard(trx, claim)).execute();
		await updateDeletion(trx, claim, {
			source_key: null,
			occurrence_cursor: null
		});
	});
	return false;
}
async function processStatus(db, claim) {
	await withTransaction(db, async (trx) => {
		if (await exactCleanupRowsRemain(trx, claim, false)) throw new Error("Collection deletion cleanup is incomplete");
		await trx.deleteFrom("_emdash_media_usage_reconciliations").where("collection_id", "=", claim.collectionId).where("collection_slug", "=", claim.collectionSlug).where(liveLeaseGuard(trx, claim)).execute();
		await trx.deleteFrom("_emdash_media_usage_index_status").where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", claim.collectionSlug).where("collection_id", "=", claim.collectionId).where(liveLeaseGuard(trx, claim)).execute();
		await updateDeletion(trx, claim, { phase: "finalize" });
	});
	return false;
}
async function finalizeDeletion(db, claim) {
	if (await tableExists(db, `ec_${claim.collectionSlug}`)) throw new Error("Collection table still exists during deletion finalization");
	if (await exactCleanupRowsRemain(db, claim)) throw new Error("Collection deletion is incomplete");
	if (await db.selectFrom("_emdash_collections").select("id").where("id", "=", claim.collectionId).where("slug", "=", claim.collectionSlug).executeTakeFirst()) throw new Error("Collection registry identity still exists");
	const result = await db.deleteFrom("_emdash_media_usage_collection_deletions").where("collection_id", "=", claim.collectionId).where("collection_slug", "=", claim.collectionSlug).where("state", "=", "leased").where("phase", "=", "finalize").where("lease_token", "=", claim.leaseToken).where(liveLeaseGuard(db, claim)).executeTakeFirst();
	if (Number(result.numDeletedRows ?? 0) !== 1) throw new Error("Collection deletion lost finalization");
	return true;
}
async function exactCleanupRowsRemain(db, claim, includeStatus = true) {
	const row = (await sql`
		SELECT
			EXISTS (
				SELECT 1 FROM _emdash_media_usage_work
				WHERE collection_id = ${claim.collectionId}
			) AS work_present,
			EXISTS (
				SELECT 1 FROM _emdash_media_usage_sources
				WHERE source_type = 'content' AND collection_id = ${claim.collectionId}
			) AS source_present,
			EXISTS (
				SELECT 1 FROM _emdash_media_usage_index_status
				WHERE adapter_id = 'content-media'
					AND scope_type = 'collection'
					AND scope_key = ${claim.collectionSlug}
					AND collection_id = ${claim.collectionId}
			) AS status_present
	`.execute(db)).rows[0];
	return Boolean(row?.work_present) || Boolean(row?.source_present) || includeStatus && Boolean(row?.status_present);
}
async function updateDeletion(db, claim, values) {
	const result = await db.updateTable("_emdash_media_usage_collection_deletions").set({
		...values,
		attempt_count: 0,
		last_error_code: null,
		updated_at: collectionDeletionCurrentTimestamp(db)
	}).where("collection_id", "=", claim.collectionId).where("state", "=", "leased").where("lease_token", "=", claim.leaseToken).where(liveLeaseGuard(db, claim)).executeTakeFirst();
	if (Number(result.numUpdatedRows ?? 0) !== 1) throw new Error("Collection deletion lease was lost");
}
function liveLeaseGuard(db, claim) {
	return isPostgres(db) ? sql`EXISTS (
			SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
			WHERE deletion.collection_id = ${claim.collectionId}
				AND deletion.state = 'leased'
				AND deletion.lease_token = ${claim.leaseToken}
				AND deletion.lease_expires_at::timestamptz > clock_timestamp()
		)` : sql`EXISTS (
			SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
			WHERE deletion.collection_id = ${claim.collectionId}
				AND deletion.state = 'leased'
				AND deletion.lease_token = ${claim.leaseToken}
				AND deletion.lease_expires_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
		)`;
}
function retryDelaySeconds$2(attemptCount) {
	return Math.min(MEDIA_USAGE_COLLECTION_DELETION_LIMITS.retryMaxSeconds, MEDIA_USAGE_COLLECTION_DELETION_LIMITS.retryBaseSeconds * 2 ** attemptCount);
}
var ACTIVATION_KEY = "incremental_capture";
var CONTENT_ADAPTER_ID = "content-media";
var COLLECTION_SCOPE = "collection";
var MAX_CANDIDATES = 100;
var MAX_PORTABLE_DURATION_SECONDS = 31536e3;
var STABLE_ERROR_CODE_PATTERN = /^[A-Z][A-Z0-9_]{0,63}$/;
var MediaUsageReconciliationRepository = class {
	constructor(db) {
		this.db = db;
	}
	async findByIdentity(collectionId, runToken) {
		assertIdentity({
			collectionId,
			runToken
		});
		const row = await this.db.selectFrom("_emdash_media_usage_reconciliations").selectAll().where("collection_id", "=", collectionId).where("run_token", "=", runToken).executeTakeFirst();
		return row ? rowToRecord(row) : null;
	}
	async beginRun(claim) {
		const now = timestampOffset(this.db, 0);
		const sameRun = sql`status = 'running' AND cursor = ${claim.runToken}`;
		return (await this.db.updateTable("_emdash_media_usage_index_status as status").set({
			status: "running",
			started_at: sql`CASE WHEN ${sameRun} THEN started_at ELSE ${now} END`,
			completed_at: null,
			cursor: claim.runToken,
			indexed_source_count: 0,
			failed_source_count: 0,
			last_error_code: null,
			change_epoch: sql`CASE WHEN ${sameRun} THEN change_epoch ELSE change_epoch + 1 END`,
			reconciliation_required: 1,
			updated_at: now
		}).where("status.adapter_id", "=", CONTENT_ADAPTER_ID).where("status.scope_type", "=", COLLECTION_SCOPE).where("status.collection_id", "=", claim.collectionId).where("status.scope_key", "=", claim.collectionSlug).where("status.capture_state", "=", "active").where("status.reconciliation_required", "=", 1).where((eb) => eb.or([
			eb("status.status", "!=", "running"),
			eb("status.cursor", "=", claim.runToken),
			manualRepairOwnerExpired(this.db)
		])).where(this.liveClaimExists(claim)).returning("change_epoch").executeTakeFirst())?.change_epoch ?? null;
	}
	async findScanUpperId(claim) {
		const tableName = contentTableName(claim.collectionSlug);
		return (await sql`
			SELECT content.id
			FROM ${sql.ref(tableName)} AS content
			WHERE ${this.liveClaimExistsSql(claim)}
			ORDER BY content.id DESC
			LIMIT 1
		`.execute(this.db)).rows[0]?.id ?? null;
	}
	async initializeScan(input) {
		const result = await this.db.updateTable("_emdash_media_usage_reconciliations as reconciliation").set({
			target_epoch: input.targetEpoch,
			field_fingerprint: input.fieldFingerprint,
			phase: "scan",
			scan_cursor: null,
			scan_upper_id: input.scanUpperId,
			source_cursor: null,
			source_upper_key: null,
			attempt_count: 0,
			last_error_code: null,
			updated_at: timestampOffset(this.db, 0)
		}).where("reconciliation.collection_id", "=", input.claim.collectionId).where("reconciliation.run_token", "=", input.claim.runToken).where("reconciliation.target_epoch", "is", null).where("reconciliation.state", "=", "leased").where("reconciliation.lease_token", "=", input.claim.leaseToken).where(liveLease(this.db)).where(this.statusOwnsRun(input.claim, input.targetEpoch)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async findScanPage(reconciliation, limit) {
		if (!Number.isSafeInteger(limit) || limit < 1 || limit > 1e3) throw new Error("Reconciliation scan page limit must be from 1 to 1000");
		if (!reconciliation.leaseToken || reconciliation.targetEpoch === null) return [];
		const tableName = contentTableName(reconciliation.collectionSlug);
		const lowerBound = reconciliation.scanCursor ? sql`AND content.id > ${reconciliation.scanCursor}` : sql``;
		const upperBound = reconciliation.scanUpperId ? sql`AND content.id <= ${reconciliation.scanUpperId}` : sql`AND 1 = 0`;
		return (await sql`
			SELECT content.id
			FROM ${sql.ref(tableName)} AS content
			WHERE 1 = 1
				${lowerBound}
				${upperBound}
				AND ${this.liveClaimExistsSql(reconciliation)}
			ORDER BY content.id ASC
			LIMIT ${limit}
		`.execute(this.db)).rows.map((row) => row.id);
	}
	async checkpointScan(input) {
		let query = this.db.updateTable("_emdash_media_usage_reconciliations as reconciliation").set({
			scan_cursor: input.nextCursor,
			attempt_count: 0,
			last_error_code: null,
			updated_at: timestampOffset(this.db, 0)
		}).where("reconciliation.collection_id", "=", input.claim.collectionId).where("reconciliation.run_token", "=", input.claim.runToken).where("reconciliation.target_epoch", "=", input.targetEpoch).where("reconciliation.state", "=", "leased").where("reconciliation.phase", "=", "scan").where("reconciliation.lease_token", "=", input.claim.leaseToken).where(liveLease(this.db)).where(this.statusOwnsRun(input.claim, input.targetEpoch));
		query = input.previousCursor ? query.where("reconciliation.scan_cursor", "=", input.previousCursor) : query.where("reconciliation.scan_cursor", "is", null);
		const result = await query.executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async ownsRun(claim, targetEpoch) {
		const result = await sql`
			SELECT ${this.statusOwnsRun(claim, targetEpoch)} AS owned
		`.execute(this.db);
		return Boolean(result.rows[0]?.owned);
	}
	async restartRun(claim, previousEpoch) {
		const now = timestampOffset(this.db, 0);
		const interruptedRestart = sql`status = 'running'
			AND cursor = ${claim.runToken}
			AND change_epoch > ${previousEpoch}`;
		return (await this.db.updateTable("_emdash_media_usage_index_status as status").set({
			status: "running",
			started_at: sql`CASE WHEN ${interruptedRestart} THEN started_at ELSE ${now} END`,
			completed_at: null,
			cursor: claim.runToken,
			last_error_code: null,
			change_epoch: sql`CASE WHEN ${interruptedRestart} THEN change_epoch ELSE change_epoch + 1 END`,
			reconciliation_required: 1,
			updated_at: now
		}).where("status.adapter_id", "=", CONTENT_ADAPTER_ID).where("status.scope_type", "=", COLLECTION_SCOPE).where("status.collection_id", "=", claim.collectionId).where("status.scope_key", "=", claim.collectionSlug).where("status.capture_state", "=", "active").where("status.reconciliation_required", "=", 1).where((eb) => eb.or([
			eb("status.status", "!=", "running"),
			eb("status.cursor", "=", claim.runToken),
			manualRepairOwnerExpired(this.db)
		])).where(this.liveClaimExists(claim)).returning("change_epoch").executeTakeFirst())?.change_epoch ?? null;
	}
	async restartScan(input) {
		const result = await this.db.updateTable("_emdash_media_usage_reconciliations as reconciliation").set({
			target_epoch: input.targetEpoch,
			field_fingerprint: input.fieldFingerprint,
			phase: "scan",
			scan_cursor: null,
			scan_upper_id: input.scanUpperId,
			source_cursor: null,
			source_upper_key: null,
			attempt_count: 0,
			next_attempt_at: timestampOffset(this.db, 0),
			last_error_code: null,
			updated_at: timestampOffset(this.db, 0)
		}).where("reconciliation.collection_id", "=", input.claim.collectionId).where("reconciliation.run_token", "=", input.claim.runToken).where("reconciliation.target_epoch", "=", input.previousEpoch).where("reconciliation.state", "=", "leased").where("reconciliation.lease_token", "=", input.claim.leaseToken).where(liveLease(this.db)).where(this.statusOwnsRun(input.claim, input.targetEpoch)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async findWorkBarrier(collectionId) {
		if (!collectionId) throw new Error("Reconciliation work barrier requires a collection ID");
		const failed = await this.db.selectFrom("_emdash_media_usage_work").select("last_error_code").where("collection_id", "=", collectionId).where("state", "=", "failed").orderBy("content_id").limit(1).executeTakeFirst();
		if (failed) return {
			state: "failed",
			errorCode: failed.last_error_code ?? "MEDIA_USAGE_PROCESSING_FAILED"
		};
		return await this.db.selectFrom("_emdash_media_usage_work").select("content_id").where("collection_id", "=", collectionId).limit(1).executeTakeFirst() ? { state: "pending" } : { state: "empty" };
	}
	async findSourceUpperKey(claim, targetEpoch) {
		return (await this.db.selectFrom("_emdash_media_usage_sources as source").select("source.source_key").where("source.source_type", "=", "content").where("source.collection_id", "=", claim.collectionId).where("source.identity_version", "=", 1).where(this.liveClaimExists(claim)).where(this.statusOwnsRun(claim, targetEpoch)).orderBy("source.source_key", "desc").limit(1).executeTakeFirst())?.source_key ?? null;
	}
	async transitionToSources(input) {
		const result = await this.db.updateTable("_emdash_media_usage_reconciliations as reconciliation").set({
			phase: "sources",
			source_cursor: null,
			source_upper_key: input.sourceUpperKey,
			attempt_count: 0,
			last_error_code: null,
			updated_at: timestampOffset(this.db, 0)
		}).where("reconciliation.collection_id", "=", input.claim.collectionId).where("reconciliation.run_token", "=", input.claim.runToken).where("reconciliation.target_epoch", "=", input.targetEpoch).where("reconciliation.field_fingerprint", "=", input.fieldFingerprint).where("reconciliation.state", "=", "leased").where("reconciliation.phase", "=", "scan").where("reconciliation.lease_token", "=", input.claim.leaseToken).where(liveLease(this.db)).where(this.statusOwnsRun(input.claim, input.targetEpoch)).where((eb) => eb.not(eb.exists(eb.selectFrom("_emdash_media_usage_work as work").select("work.content_id").where("work.collection_id", "=", input.claim.collectionId)))).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async findSourcePage(reconciliation, limit) {
		if (!Number.isSafeInteger(limit) || limit < 1 || limit > 1e3) throw new Error("Reconciliation source page limit must be from 1 to 1000");
		if (!reconciliation.leaseToken || reconciliation.targetEpoch === null) return [];
		let query = this.db.selectFrom("_emdash_media_usage_sources as source").select([
			"source.source_key",
			"source.content_id",
			"source.source_variant"
		]).where("source.source_type", "=", "content").where("source.collection_id", "=", reconciliation.collectionId).where("source.identity_version", "=", 1).where(this.liveClaimExists(reconciliation)).where(this.statusOwnsRun(reconciliation, reconciliation.targetEpoch));
		if (reconciliation.sourceCursor) query = query.where("source.source_key", ">", reconciliation.sourceCursor);
		if (reconciliation.sourceUpperKey) query = query.where("source.source_key", "<=", reconciliation.sourceUpperKey);
		else query = query.where(sql`1 = 0`);
		return (await query.orderBy("source.source_key").limit(limit).execute()).map((row) => ({
			sourceKey: row.source_key,
			contentId: row.content_id,
			sourceVariant: row.source_variant
		}));
	}
	async findMissingContentIds(collectionSlug, contentIds) {
		const unique = [...new Set(contentIds)];
		if (unique.length === 0) return [];
		if (unique.length > 1e3 || unique.some((contentId) => !contentId)) throw new Error("Reconciliation source page has invalid content identity");
		const tableName = contentTableName(collectionSlug);
		const existing = await sql`
			WITH requested AS (${jsonTextValues(this.db, unique)})
			SELECT content.id
			FROM ${sql.ref(tableName)} AS content
			INNER JOIN requested ON requested.value = content.id
		`.execute(this.db);
		const present = new Set(existing.rows.map((row) => row.id));
		return unique.filter((contentId) => !present.has(contentId));
	}
	async checkpointSources(input) {
		let query = this.db.updateTable("_emdash_media_usage_reconciliations as reconciliation").set({
			source_cursor: input.nextCursor,
			attempt_count: 0,
			last_error_code: null,
			updated_at: timestampOffset(this.db, 0)
		}).where("reconciliation.collection_id", "=", input.claim.collectionId).where("reconciliation.run_token", "=", input.claim.runToken).where("reconciliation.target_epoch", "=", input.targetEpoch).where("reconciliation.state", "=", "leased").where("reconciliation.phase", "=", "sources").where("reconciliation.lease_token", "=", input.claim.leaseToken).where(liveLease(this.db)).where(this.statusOwnsRun(input.claim, input.targetEpoch));
		query = input.previousCursor ? query.where("reconciliation.source_cursor", "=", input.previousCursor) : query.where("reconciliation.source_cursor", "is", null);
		const result = await query.executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async finishFailedCoverage(collectionId, runToken) {
		assertIdentity({
			collectionId,
			runToken
		});
		const now = timestampOffset(this.db, 0);
		const result = await this.db.updateTable("_emdash_media_usage_index_status as status").set({
			status: sql`CASE WHEN EXISTS (
					SELECT 1 FROM _emdash_media_usage_sources AS source
					WHERE source.source_type = 'content'
						AND source.collection_id = ${collectionId}
						AND source.identity_version = 1
					LIMIT 1
				) THEN 'partial' ELSE 'failed' END`,
			completed_at: null,
			cursor: null,
			last_error_code: sql`CASE WHEN (
					SELECT reconciliation.last_error_code
					FROM _emdash_media_usage_reconciliations AS reconciliation
					WHERE reconciliation.collection_id = ${collectionId}
						AND reconciliation.run_token = ${runToken}
				) = 'MEDIA_USAGE_RECONCILIATION_ENTRY_FAILED'
				THEN COALESCE(
					(SELECT work.last_error_code
					 FROM _emdash_media_usage_work AS work
					 WHERE work.collection_id = ${collectionId} AND work.state = 'failed'
					 ORDER BY work.content_id LIMIT 1),
					'MEDIA_USAGE_RECONCILIATION_ENTRY_FAILED'
				)
				ELSE (
					SELECT reconciliation.last_error_code
					FROM _emdash_media_usage_reconciliations AS reconciliation
					WHERE reconciliation.collection_id = ${collectionId}
						AND reconciliation.run_token = ${runToken}
				) END`,
			reconciliation_required: 1,
			updated_at: now
		}).where("status.adapter_id", "=", CONTENT_ADAPTER_ID).where("status.scope_type", "=", COLLECTION_SCOPE).where("status.collection_id", "=", collectionId).where("status.status", "=", "running").where("status.cursor", "=", runToken).where(sql`status.change_epoch = (
				SELECT reconciliation.target_epoch
				FROM _emdash_media_usage_reconciliations AS reconciliation
				WHERE reconciliation.collection_id = ${collectionId}
					AND reconciliation.run_token = ${runToken}
			)`).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_reconciliations as reconciliation").select("reconciliation.collection_id").where("reconciliation.collection_id", "=", collectionId).where("reconciliation.run_token", "=", runToken).where("reconciliation.state", "=", "failed"))).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async finalizeCoverage(input) {
		const now = timestampOffset(this.db, 0);
		const result = await this.db.updateTable("_emdash_media_usage_index_status as status").set({
			status: "complete",
			schema_version: input.schemaVersion,
			completed_at: now,
			cursor: null,
			last_error_code: null,
			reconciliation_required: 0,
			updated_at: now
		}).where("status.adapter_id", "=", CONTENT_ADAPTER_ID).where("status.scope_type", "=", COLLECTION_SCOPE).where("status.collection_id", "=", input.claim.collectionId).where("status.scope_key", "=", input.claim.collectionSlug).where("status.capture_state", "=", "active").where("status.reconciliation_required", "=", 1).where("status.status", "=", "running").where("status.cursor", "=", input.claim.runToken).where("status.change_epoch", "=", input.targetEpoch).where((eb) => eb.not(eb.exists(eb.selectFrom("_emdash_media_usage_work as work").select("work.content_id").where("work.collection_id", "=", input.claim.collectionId)))).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_reconciliations as reconciliation").innerJoin("_emdash_collections as collection", (join) => join.onRef("collection.id", "=", "reconciliation.collection_id").onRef("collection.slug", "=", "reconciliation.collection_slug")).select("reconciliation.collection_id").where("reconciliation.collection_id", "=", input.claim.collectionId).where("reconciliation.run_token", "=", input.claim.runToken).where("reconciliation.target_epoch", "=", input.targetEpoch).where("reconciliation.field_fingerprint", "=", input.fieldFingerprint).where("reconciliation.state", "=", "leased").where("reconciliation.phase", "=", "sources").where("reconciliation.lease_token", "=", input.claim.leaseToken).where(liveLease(this.db, "reconciliation.lease_expires_at")).where((inner) => inner.not(inner.exists(inner.selectFrom("_emdash_media_usage_collection_deletions as deletion").select("deletion.collection_id").where("deletion.collection_id", "=", input.claim.collectionId)))))).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_activation as activation").select("activation.task_key").where("activation.task_key", "=", ACTIVATION_KEY).where("activation.state", "=", "active"))).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async deleteFinalized(claim) {
		const result = await this.db.deleteFrom("_emdash_media_usage_reconciliations as reconciliation").where("reconciliation.collection_id", "=", claim.collectionId).where("reconciliation.run_token", "=", claim.runToken).where("reconciliation.state", "=", "leased").where("reconciliation.lease_token", "=", claim.leaseToken).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_index_status as status").select("status.collection_id").where("status.collection_id", "=", claim.collectionId).where("status.scope_key", "=", claim.collectionSlug).where("status.status", "=", "complete").where("status.reconciliation_required", "=", 0))).executeTakeFirst();
		return Number(result.numDeletedRows ?? 0) === 1;
	}
	async deleteOneObsolete() {
		return (await sql`
			DELETE FROM _emdash_media_usage_reconciliations
			WHERE (collection_id, run_token) IN (
				SELECT reconciliation.collection_id, reconciliation.run_token
				FROM _emdash_media_usage_reconciliations AS reconciliation
				INNER JOIN _emdash_media_usage_index_status AS status
					ON status.collection_id = reconciliation.collection_id
					AND status.scope_key = reconciliation.collection_slug
				WHERE status.adapter_id = ${CONTENT_ADAPTER_ID}
					AND status.scope_type = ${COLLECTION_SCOPE}
					AND status.reconciliation_required = 0
				ORDER BY reconciliation.updated_at, reconciliation.collection_id
				LIMIT 1
			)
			RETURNING collection_id
		`.execute(this.db)).rows.length === 1;
	}
	liveClaimExists(claim) {
		return this.liveClaimExistsSql(claim);
	}
	liveClaimExistsSql(claim) {
		return sql`EXISTS (
			SELECT 1
			FROM _emdash_media_usage_reconciliations AS reconciliation
			INNER JOIN _emdash_collections AS collection
				ON collection.id = reconciliation.collection_id
				AND collection.slug = reconciliation.collection_slug
			WHERE reconciliation.collection_id = ${claim.collectionId}
				AND reconciliation.collection_slug = ${claim.collectionSlug}
				AND reconciliation.run_token = ${claim.runToken}
				AND reconciliation.state = 'leased'
				AND reconciliation.lease_token = ${claim.leaseToken}
				AND ${liveLease(this.db, "reconciliation.lease_expires_at")}
				AND EXISTS (
					SELECT 1 FROM _emdash_media_usage_activation AS activation
					WHERE activation.task_key = ${ACTIVATION_KEY}
						AND activation.state = 'active'
				)
				AND NOT EXISTS (
					SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
					WHERE deletion.collection_id = reconciliation.collection_id
				)
		)`;
	}
	statusOwnsRun(claim, targetEpoch) {
		return sql`EXISTS (
			SELECT 1 FROM _emdash_media_usage_index_status AS status
			WHERE status.adapter_id = ${CONTENT_ADAPTER_ID}
				AND status.scope_type = ${COLLECTION_SCOPE}
				AND status.collection_id = ${claim.collectionId}
				AND status.scope_key = ${claim.collectionSlug}
				AND status.capture_state = 'active'
				AND status.reconciliation_required = 1
				AND status.status = 'running'
				AND status.cursor = ${claim.runToken}
				AND status.change_epoch = ${targetEpoch}
		)`;
	}
	async seedNextCandidate() {
		const runToken = ulid();
		const now = timestampOffset(this.db, 0);
		return (await sql`
			INSERT INTO _emdash_media_usage_reconciliations (
				collection_id,
				collection_slug,
				run_token,
				next_attempt_at,
				updated_at
			)
			SELECT status.collection_id, status.scope_key, ${runToken}, ${now}, ${now}
			FROM _emdash_media_usage_index_status AS status
			INNER JOIN _emdash_collections AS collection
				ON collection.id = status.collection_id
				AND collection.slug = status.scope_key
			WHERE status.adapter_id = ${CONTENT_ADAPTER_ID}
				AND status.scope_type = ${COLLECTION_SCOPE}
				AND status.capture_state = 'active'
				AND status.reconciliation_required = 1
				AND status.collection_id IS NOT NULL
				AND EXISTS (
					SELECT 1 FROM _emdash_media_usage_activation AS activation
					WHERE activation.task_key = ${ACTIVATION_KEY}
						AND activation.state = 'active'
				)
				AND NOT EXISTS (
					SELECT 1 FROM _emdash_media_usage_reconciliations AS existing
					WHERE existing.collection_id = status.collection_id
				)
				AND NOT EXISTS (
					SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
					WHERE deletion.collection_id = status.collection_id
				)
			ORDER BY status.collection_id
			LIMIT 1
			ON CONFLICT (collection_id) DO NOTHING
			RETURNING collection_id
		`.execute(this.db)).rows.length === 1;
	}
	async findDue(limit) {
		assertLimit(limit);
		const nextAttemptIsDue = timestampIsDue(this.db, "next_attempt_at");
		return (await sql`
			WITH pending_candidates AS (
				SELECT * FROM _emdash_media_usage_reconciliations
				WHERE state = 'pending' AND ${nextAttemptIsDue}
				ORDER BY next_attempt_at, updated_at, collection_id
				LIMIT ${limit}
			), retry_candidates AS (
				SELECT * FROM _emdash_media_usage_reconciliations
				WHERE state = 'retry' AND ${nextAttemptIsDue}
				ORDER BY next_attempt_at, updated_at, collection_id
				LIMIT ${limit}
			), leased_candidates AS (
				SELECT * FROM _emdash_media_usage_reconciliations
				WHERE state = 'leased' AND ${timestampIsDue(this.db, "lease_expires_at")}
				ORDER BY lease_expires_at, updated_at, collection_id
				LIMIT ${limit}
			), candidates AS (
				SELECT * FROM pending_candidates
				UNION ALL SELECT * FROM retry_candidates
				UNION ALL SELECT * FROM leased_candidates
			)
			SELECT * FROM candidates
			ORDER BY CASE WHEN state = 'leased' THEN lease_expires_at ELSE next_attempt_at END,
				updated_at,
				collection_id
			LIMIT ${limit}
		`.execute(this.db)).rows.map(rowToRecord);
	}
	async hasDeferredCandidate() {
		return await this.db.selectFrom("_emdash_media_usage_reconciliations").select("collection_id").where("state", "in", [
			"pending",
			"retry",
			"leased"
		]).limit(1).executeTakeFirst() !== void 0;
	}
	async wakeDrainedBarrierCandidate() {
		const now = timestampOffset(this.db, 0);
		return (await sql`
			UPDATE _emdash_media_usage_reconciliations
			SET next_attempt_at = ${now}, updated_at = ${now}
			WHERE collection_id = (
				SELECT reconciliation.collection_id
				FROM _emdash_media_usage_reconciliations AS reconciliation
				INNER JOIN _emdash_media_usage_index_status AS status
					ON status.collection_id = reconciliation.collection_id
					AND status.scope_key = reconciliation.collection_slug
				WHERE reconciliation.state = 'pending'
					AND reconciliation.target_epoch IS NOT NULL
					AND NOT ${timestampIsDue(this.db, "reconciliation.next_attempt_at")}
					AND status.adapter_id = ${CONTENT_ADAPTER_ID}
					AND status.scope_type = ${COLLECTION_SCOPE}
					AND status.capture_state = 'active'
					AND status.reconciliation_required = 1
					AND status.status = 'running'
					AND status.cursor = reconciliation.run_token
					AND status.change_epoch = reconciliation.target_epoch
					AND NOT EXISTS (
						SELECT 1 FROM _emdash_media_usage_work AS work
						WHERE work.collection_id = reconciliation.collection_id
					)
					AND NOT EXISTS (
						SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
						WHERE deletion.collection_id = reconciliation.collection_id
					)
				ORDER BY reconciliation.next_attempt_at, reconciliation.updated_at,
					reconciliation.collection_id
				LIMIT 1
			)
			AND state = 'pending'
			AND NOT ${timestampIsDue(this.db, "_emdash_media_usage_reconciliations.next_attempt_at")}
			AND EXISTS (
				SELECT 1 FROM _emdash_media_usage_activation AS activation
				WHERE activation.task_key = ${ACTIVATION_KEY}
					AND activation.state = 'active'
			)
			AND NOT EXISTS (
				SELECT 1 FROM _emdash_media_usage_work AS work
				WHERE work.collection_id = _emdash_media_usage_reconciliations.collection_id
			)
			RETURNING collection_id
		`.execute(this.db)).rows.length === 1;
	}
	async findFailed(limit) {
		assertLimit(limit);
		return (await this.db.selectFrom("_emdash_media_usage_reconciliations as reconciliation").innerJoin("_emdash_media_usage_index_status as status", (join) => join.onRef("status.collection_id", "=", "reconciliation.collection_id").onRef("status.scope_key", "=", "reconciliation.collection_slug")).selectAll("reconciliation").where("reconciliation.state", "=", "failed").where("status.adapter_id", "=", CONTENT_ADAPTER_ID).where("status.scope_type", "=", COLLECTION_SCOPE).where((eb) => eb.or([
			eb("status.reconciliation_required", "=", 0),
			eb.and([eb("status.status", "=", "running"), eb("status.cursor", "=", eb.ref("reconciliation.run_token"))]),
			eb.and([eb("status.cursor", "is", null), eb("status.change_epoch", ">", eb.ref("reconciliation.target_epoch"))])
		])).orderBy("reconciliation.updated_at").orderBy("reconciliation.collection_id").limit(limit).execute()).map(rowToRecord);
	}
	async claim(input) {
		assertIdentity(input);
		assertDuration(input.leaseDurationSeconds, "lease duration");
		const leaseToken = ulid();
		const row = await this.db.updateTable("_emdash_media_usage_reconciliations as reconciliation").set({
			state: "leased",
			lease_token: leaseToken,
			lease_expires_at: timestampOffset(this.db, input.leaseDurationSeconds),
			updated_at: timestampOffset(this.db, 0)
		}).where("reconciliation.collection_id", "=", input.collectionId).where("reconciliation.run_token", "=", input.runToken).where((eb) => eb.or([eb.and([eb("reconciliation.state", "in", ["pending", "retry"]), timestampIsDue(this.db, "reconciliation.next_attempt_at")]), eb.and([eb("reconciliation.state", "=", "leased"), timestampIsDue(this.db, "reconciliation.lease_expires_at")])])).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_activation as activation").select("activation.task_key").where("activation.task_key", "=", ACTIVATION_KEY).where("activation.state", "=", "active"))).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_index_status as status").innerJoin("_emdash_collections as collection", (join) => join.onRef("collection.id", "=", "status.collection_id").onRef("collection.slug", "=", "status.scope_key")).select("status.collection_id").whereRef("status.collection_id", "=", "reconciliation.collection_id").whereRef("status.scope_key", "=", "reconciliation.collection_slug").where("status.adapter_id", "=", CONTENT_ADAPTER_ID).where("status.scope_type", "=", COLLECTION_SCOPE).where("status.capture_state", "=", "active").where("status.reconciliation_required", "=", 1))).where((eb) => eb.not(eb.exists(eb.selectFrom("_emdash_media_usage_collection_deletions as deletion").select("deletion.collection_id").whereRef("deletion.collection_id", "=", "reconciliation.collection_id")))).returningAll().executeTakeFirst();
		return row ? {
			...rowToRecord(row),
			leaseToken
		} : null;
	}
	async release(input) {
		assertLeaseIdentity(input);
		assertDuration(input.delaySeconds, "release delay", true);
		const result = await this.db.updateTable("_emdash_media_usage_reconciliations").set({
			state: "pending",
			next_attempt_at: timestampOffset(this.db, input.delaySeconds),
			lease_token: null,
			lease_expires_at: null,
			updated_at: timestampOffset(this.db, 0)
		}).where("collection_id", "=", input.collectionId).where("run_token", "=", input.runToken).where("state", "=", "leased").where("lease_token", "=", input.leaseToken).where(liveLease(this.db)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async recordFailure(input) {
		assertLeaseIdentity(input);
		if (!STABLE_ERROR_CODE_PATTERN.test(input.errorCode)) throw new Error("Reconciliation failure requires a stable error code");
		assertDuration(input.retryDelaySeconds, "retry delay", true);
		const result = await this.db.updateTable("_emdash_media_usage_reconciliations").set({
			state: input.terminal ? "failed" : sql`CASE WHEN attempt_count >= 4 THEN 'failed' ELSE 'retry' END`,
			...input.terminal ? { target_epoch: sql`COALESCE(
								target_epoch,
								(SELECT status.change_epoch
								 FROM _emdash_media_usage_index_status AS status
								 WHERE status.adapter_id = ${CONTENT_ADAPTER_ID}
									AND status.scope_type = ${COLLECTION_SCOPE}
									AND status.collection_id = ${input.collectionId}
									AND status.status = 'running'
									AND status.cursor = ${input.runToken})
							)` } : {},
			attempt_count: sql`attempt_count + 1`,
			next_attempt_at: timestampOffset(this.db, input.retryDelaySeconds),
			lease_token: null,
			lease_expires_at: null,
			last_error_code: input.errorCode,
			updated_at: timestampOffset(this.db, 0)
		}).where("collection_id", "=", input.collectionId).where("run_token", "=", input.runToken).where("state", "=", "leased").where("lease_token", "=", input.leaseToken).where(liveLease(this.db)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async recordEntryFailure(claim) {
		const result = await this.db.updateTable("_emdash_media_usage_reconciliations as reconciliation").set({
			state: "failed",
			attempt_count: sql`attempt_count + 1`,
			next_attempt_at: timestampOffset(this.db, 0),
			lease_token: null,
			lease_expires_at: null,
			last_error_code: "MEDIA_USAGE_RECONCILIATION_ENTRY_FAILED",
			updated_at: timestampOffset(this.db, 0)
		}).where("reconciliation.collection_id", "=", claim.collectionId).where("reconciliation.run_token", "=", claim.runToken).where("reconciliation.state", "=", "leased").where("reconciliation.lease_token", "=", claim.leaseToken).where(liveLease(this.db)).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_work as work").select("work.content_id").where("work.collection_id", "=", claim.collectionId).where("work.state", "=", "failed"))).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async resetFailedForNewEpoch(observed) {
		const collectionId = "collection_id" in observed ? observed.collection_id : observed.collectionId;
		const runToken = "run_token" in observed ? observed.run_token : observed.runToken;
		const targetEpoch = "target_epoch" in observed ? observed.target_epoch : observed.targetEpoch;
		if (targetEpoch === null) return false;
		const now = timestampOffset(this.db, 0);
		const result = await this.db.updateTable("_emdash_media_usage_reconciliations as reconciliation").set({
			state: "pending",
			phase: "scan",
			target_epoch: null,
			field_fingerprint: null,
			scan_cursor: null,
			scan_upper_id: null,
			source_cursor: null,
			source_upper_key: null,
			attempt_count: 0,
			next_attempt_at: now,
			lease_token: null,
			lease_expires_at: null,
			last_error_code: null,
			updated_at: now
		}).where("reconciliation.collection_id", "=", collectionId).where("reconciliation.run_token", "=", runToken).where("reconciliation.state", "=", "failed").where("reconciliation.target_epoch", "=", targetEpoch).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_index_status as status").select("status.collection_id").whereRef("status.collection_id", "=", "reconciliation.collection_id").whereRef("status.scope_key", "=", "reconciliation.collection_slug").where("status.adapter_id", "=", CONTENT_ADAPTER_ID).where("status.scope_type", "=", COLLECTION_SCOPE).where("status.capture_state", "=", "active").where("status.reconciliation_required", "=", 1).where((status) => status.or([status("status.cursor", "is", null), status.and([status("status.status", "=", "running"), status("status.cursor", "=", runToken)])])).where("status.change_epoch", ">", targetEpoch))).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
};
function rowToRecord(row) {
	if (!isState(row.state) || !isPhase(row.phase) || !Number.isSafeInteger(row.attempt_count)) throw new Error("Invalid media usage reconciliation lifecycle");
	return {
		collectionId: row.collection_id,
		collectionSlug: row.collection_slug,
		runToken: row.run_token,
		targetEpoch: row.target_epoch,
		fieldFingerprint: row.field_fingerprint,
		state: row.state,
		phase: row.phase,
		scanCursor: row.scan_cursor,
		scanUpperId: row.scan_upper_id,
		sourceCursor: row.source_cursor,
		sourceUpperKey: row.source_upper_key,
		attemptCount: row.attempt_count,
		nextAttemptAt: row.next_attempt_at,
		leaseToken: row.lease_token,
		leaseExpiresAt: row.lease_expires_at,
		lastErrorCode: row.last_error_code,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
function isState(state) {
	return state === "pending" || state === "retry" || state === "leased" || state === "failed";
}
function isPhase(phase) {
	return phase === "scan" || phase === "sources";
}
function assertLimit(limit) {
	if (!Number.isSafeInteger(limit) || limit < 1 || limit > MAX_CANDIDATES) throw new Error("Reconciliation candidate limit must be from 1 to 100");
}
function assertIdentity(input) {
	if (!input.collectionId || !input.runToken) throw new Error("Reconciliation requires an exact collection and run token");
}
function assertLeaseIdentity(input) {
	assertIdentity(input);
	if (!input.leaseToken) throw new Error("Reconciliation requires a lease token");
}
function assertDuration(value, label, allowZero = false) {
	if (!Number.isSafeInteger(value) || value < (allowZero ? 0 : 1) || value > MAX_PORTABLE_DURATION_SECONDS) throw new Error(`Reconciliation ${label} is outside the portable range`);
}
function manualRepairOwnerExpired(db) {
	return sql`status.started_at IS NULL
		OR status.started_at <= ${timestampOffset(db, -900)}`;
}
function liveLease(db, column = "lease_expires_at") {
	const expiry = sql.ref(column);
	return isPostgres(db) ? sql`${expiry} > to_char(statement_timestamp() AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')` : sql`${expiry} > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;
}
function timestampIsDue(db, column) {
	const value = sql.ref(column);
	return isPostgres(db) ? sql`${value} <= to_char(statement_timestamp() AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')` : sql`${value} <= strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;
}
function timestampOffset(db, offsetSeconds) {
	if (isPostgres(db)) return sql`to_char(
			(clock_timestamp() AT TIME ZONE 'UTC') + (${offsetSeconds} * INTERVAL '1 second'),
			'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'
		)`;
	return sql`strftime(
		'%Y-%m-%dT%H:%M:%fZ',
		'now',
		${`${offsetSeconds >= 0 ? "+" : ""}${offsetSeconds} seconds`}
	)`;
}
function contentTableName(collectionSlug) {
	validateIdentifier(collectionSlug, "collection slug");
	const tableName = `ec_${collectionSlug}`;
	validateIdentifier(tableName, "content table");
	return tableName;
}
var MEDIA_USAGE_RECONCILIATION_LIMITS = Object.freeze({
	candidatesPerTick: 4,
	scanPageSize: 1e3,
	sourcePageSize: 1e3,
	leaseDurationSeconds: 60,
	maxAttempts: 5,
	retryBaseSeconds: 30,
	retryMaxSeconds: 900,
	retryJitterRatio: .25
});
async function processDueMediaUsageReconciliationDetailed(db, options = {}) {
	if (!options.activationKnownActive) {
		if ((await db.selectFrom("_emdash_media_usage_activation").select("state").where("task_key", "=", "incremental_capture").executeTakeFirst())?.state !== "active") return {
			outcome: "inactive",
			consumedUnit: false,
			hasDeferredCandidate: false
		};
	}
	const reconciliation = new MediaUsageReconciliationRepository(db);
	if (await reconciliation.deleteOneObsolete()) return {
		outcome: "completed",
		consumedUnit: true,
		hasDeferredCandidate: false
	};
	const [failed] = await reconciliation.findFailed(1);
	if (failed) {
		if (await reconciliation.finishFailedCoverage(failed.collectionId, failed.runToken)) return {
			outcome: "failed",
			consumedUnit: true,
			hasDeferredCandidate: false
		};
		if (await reconciliation.resetFailedForNewEpoch(failed)) return {
			outcome: "advanced",
			consumedUnit: true,
			hasDeferredCandidate: false
		};
	}
	const seeded = await reconciliation.seedNextCandidate();
	const candidates = await reconciliation.findDue(MEDIA_USAGE_RECONCILIATION_LIMITS.candidatesPerTick);
	let claim = null;
	for (const candidate of candidates) {
		claim = await reconciliation.claim({
			collectionId: candidate.collectionId,
			runToken: candidate.runToken,
			leaseDurationSeconds: MEDIA_USAGE_RECONCILIATION_LIMITS.leaseDurationSeconds
		});
		if (claim) break;
	}
	if (!claim) return {
		outcome: candidates.length === 0 ? "not_due" : "claim_lost",
		consumedUnit: seeded,
		hasDeferredCandidate: candidates.length === 0 && await reconciliation.hasDeferredCandidate()
	};
	try {
		return {
			outcome: await processClaimedReconciliation(db, claim),
			consumedUnit: true,
			hasDeferredCandidate: false
		};
	} catch (error) {
		const terminal = claim.attemptCount + 1 >= MEDIA_USAGE_RECONCILIATION_LIMITS.maxAttempts;
		if (!await reconciliation.recordFailure({
			collectionId: claim.collectionId,
			runToken: claim.runToken,
			leaseToken: claim.leaseToken,
			errorCode: "MEDIA_USAGE_RECONCILIATION_FAILED",
			retryDelaySeconds: retryDelaySeconds$1(claim.attemptCount),
			terminal
		})) return {
			outcome: "claim_lost",
			consumedUnit: true,
			hasDeferredCandidate: false
		};
		if (terminal) await reconciliation.finishFailedCoverage(claim.collectionId, claim.runToken);
		console.error("[media-usage:reconciliation] Processing failed:", error);
		return {
			outcome: terminal ? "failed" : "retry",
			consumedUnit: true,
			hasDeferredCandidate: false
		};
	}
}
async function processClaimedMediaUsageReconciliationScan(db, claim, options = {}, knownCurrent) {
	const reconciliation = new MediaUsageReconciliationRepository(db);
	let current = knownCurrent ?? await reconciliation.findByIdentity(claim.collectionId, claim.runToken);
	if (!current || current.leaseToken !== claim.leaseToken || current.phase !== "scan") return "deferred";
	let fields;
	let fieldFingerprint;
	if (current.targetEpoch === null) {
		const targetEpoch = await reconciliation.beginRun(claim);
		if (targetEpoch === null) {
			await reconciliation.release({
				...claim,
				delaySeconds: 30
			});
			return "deferred";
		}
		fields = await loadContentMediaUsageFields(db, claim.collectionSlug, claim.collectionId);
		fieldFingerprint = await buildContentMediaUsageFieldFingerprint(fields);
		const scanUpperId = fields.extractionFields.length === 0 ? null : await reconciliation.findScanUpperId(claim);
		if (!await reconciliation.initializeScan({
			claim,
			targetEpoch,
			fieldFingerprint,
			scanUpperId
		})) return "deferred";
		current = {
			...current,
			targetEpoch,
			fieldFingerprint,
			scanCursor: null,
			scanUpperId,
			sourceCursor: null,
			sourceUpperKey: null
		};
	} else {
		fields = await loadContentMediaUsageFields(db, claim.collectionSlug, claim.collectionId);
		fieldFingerprint = await buildContentMediaUsageFieldFingerprint(fields);
	}
	if (current.fieldFingerprint !== fieldFingerprint || current.targetEpoch === null) return "restart_required";
	const contentIds = await reconciliation.findScanPage(current, MEDIA_USAGE_RECONCILIATION_LIMITS.scanPageSize);
	if (contentIds.length === 0) {
		if (options.releaseOnExhausted ?? true) await reconciliation.release({
			...claim,
			delaySeconds: 30
		});
		return "exhausted";
	}
	await new MediaUsageWorkRepository(db).enqueueReconciliationPage({
		collectionId: claim.collectionId,
		collectionSlug: claim.collectionSlug,
		runToken: claim.runToken,
		leaseToken: claim.leaseToken,
		changeEpoch: current.targetEpoch,
		phase: "scan",
		contentIds
	});
	const nextCursor = contentIds.at(-1);
	if (!await reconciliation.checkpointScan({
		claim,
		targetEpoch: current.targetEpoch,
		previousCursor: current.scanCursor,
		nextCursor
	})) return "deferred";
	if (!await reconciliation.release({
		...claim,
		delaySeconds: 0
	})) return "deferred";
	return "advanced";
}
async function processClaimedReconciliation(db, claim) {
	const reconciliation = new MediaUsageReconciliationRepository(db);
	let current = claim;
	if (current.targetEpoch !== null && !await reconciliation.ownsRun(claim, current.targetEpoch)) return restartReconciliation(db, reconciliation, claim, current);
	if (current.targetEpoch !== null) await new MediaUsageWorkRepository(db).deleteObsoleteReconciliationWork({
		collectionId: claim.collectionId,
		collectionSlug: claim.collectionSlug,
		runToken: claim.runToken,
		leaseToken: claim.leaseToken,
		targetEpoch: current.targetEpoch
	});
	if (current.phase === "scan") {
		const outcome = await processClaimedMediaUsageReconciliationScan(db, claim, { releaseOnExhausted: false }, current);
		if (outcome === "restart_required") {
			current = await reconciliation.findByIdentity(claim.collectionId, claim.runToken) ?? current;
			return restartReconciliation(db, reconciliation, claim, current);
		}
		if (outcome !== "exhausted") return outcome;
		if (current.targetEpoch === null || current.fieldFingerprint === null) current = await reconciliation.findByIdentity(claim.collectionId, claim.runToken) ?? current;
		const barrier = await reconciliation.findWorkBarrier(claim.collectionId);
		if (barrier.state === "failed") return failReconciliation(reconciliation, claim, barrier.errorCode, true);
		if (barrier.state === "pending") {
			await reconciliation.release({
				...claim,
				delaySeconds: 30
			});
			return "deferred";
		}
		if (current.targetEpoch === null || current.fieldFingerprint === null) return "claim_lost";
		const sourceUpperKey = await reconciliation.findSourceUpperKey(claim, current.targetEpoch);
		if (!await reconciliation.transitionToSources({
			claim,
			targetEpoch: current.targetEpoch,
			fieldFingerprint: current.fieldFingerprint,
			sourceUpperKey
		})) return "claim_lost";
		if (!await reconciliation.release({
			...claim,
			delaySeconds: 0
		})) return "claim_lost";
		return "advanced";
	}
	return processSourcePhase(db, reconciliation, claim, current);
}
async function processSourcePhase(db, reconciliation, claim, current) {
	if (current.targetEpoch === null || current.fieldFingerprint === null) return "claim_lost";
	const fields = await loadContentMediaUsageFields(db, claim.collectionSlug, claim.collectionId);
	const fieldFingerprint = await buildContentMediaUsageFieldFingerprint(fields);
	if (fieldFingerprint !== current.fieldFingerprint) return restartReconciliation(db, reconciliation, claim, current, fields, fieldFingerprint);
	const page = await reconciliation.findSourcePage(current, MEDIA_USAGE_RECONCILIATION_LIMITS.sourcePageSize);
	if (page.length > 0) {
		let enqueuedMissingContent = false;
		if (page.some((source) => !source.contentId || source.sourceVariant !== "columns" && source.sourceVariant !== "draft_overlay")) return failReconciliation(reconciliation, claim, "MEDIA_USAGE_RECONCILIATION_INVALID_SOURCE", false);
		const contentIds = [...new Set(page.map((source) => source.contentId))];
		const enqueueIds = fields.extractionFields.length === 0 ? contentIds : await reconciliation.findMissingContentIds(claim.collectionSlug, contentIds);
		if (enqueueIds.length > 0) {
			await new MediaUsageWorkRepository(db).enqueueReconciliationPage({
				collectionId: claim.collectionId,
				collectionSlug: claim.collectionSlug,
				runToken: claim.runToken,
				leaseToken: claim.leaseToken,
				changeEpoch: current.targetEpoch,
				phase: "sources",
				contentIds: enqueueIds
			});
			enqueuedMissingContent = true;
		}
		if (!await reconciliation.checkpointSources({
			claim,
			targetEpoch: current.targetEpoch,
			previousCursor: current.sourceCursor,
			nextCursor: page.at(-1).sourceKey
		})) return "claim_lost";
		if (enqueuedMissingContent || page.length === MEDIA_USAGE_RECONCILIATION_LIMITS.sourcePageSize) {
			if (!await reconciliation.release({
				...claim,
				delaySeconds: 0
			})) return "claim_lost";
			return "advanced";
		}
	}
	const barrier = await reconciliation.findWorkBarrier(claim.collectionId);
	if (barrier.state === "failed") return failReconciliation(reconciliation, claim, barrier.errorCode, true);
	if (barrier.state === "pending") {
		await reconciliation.release({
			...claim,
			delaySeconds: 30
		});
		return "deferred";
	}
	if (!await reconciliation.finalizeCoverage({
		claim,
		targetEpoch: current.targetEpoch,
		fieldFingerprint,
		schemaVersion: 2
	})) return "claim_lost";
	if (!await reconciliation.deleteFinalized(claim)) return "claim_lost";
	return "completed";
}
async function restartReconciliation(db, reconciliation, claim, current, fields, fieldFingerprint) {
	if (current.targetEpoch === null) return "claim_lost";
	const discoveredFields = fields ?? await loadContentMediaUsageFields(db, claim.collectionSlug, claim.collectionId);
	const fingerprint = fieldFingerprint ?? await buildContentMediaUsageFieldFingerprint(discoveredFields);
	const targetEpoch = await reconciliation.restartRun(claim, current.targetEpoch);
	if (targetEpoch === null) {
		await reconciliation.release({
			...claim,
			delaySeconds: 30
		});
		return "deferred";
	}
	const scanUpperId = discoveredFields.extractionFields.length === 0 ? null : await reconciliation.findScanUpperId(claim);
	if (!await reconciliation.restartScan({
		claim,
		previousEpoch: current.targetEpoch,
		targetEpoch,
		fieldFingerprint: fingerprint,
		scanUpperId
	})) return "claim_lost";
	if (!await reconciliation.release({
		...claim,
		delaySeconds: 0
	})) return "claim_lost";
	return "advanced";
}
async function failReconciliation(reconciliation, claim, errorCode, entryFailure) {
	if (!(entryFailure ? await reconciliation.recordEntryFailure(claim) : await reconciliation.recordFailure({
		collectionId: claim.collectionId,
		runToken: claim.runToken,
		leaseToken: claim.leaseToken,
		errorCode,
		retryDelaySeconds: 0,
		terminal: true
	}))) return "claim_lost";
	await reconciliation.finishFailedCoverage(claim.collectionId, claim.runToken);
	return "failed";
}
function retryDelaySeconds$1(attemptCount) {
	const exponential = Math.min(MEDIA_USAGE_RECONCILIATION_LIMITS.retryMaxSeconds, MEDIA_USAGE_RECONCILIATION_LIMITS.retryBaseSeconds * 2 ** attemptCount);
	const jitter = Math.floor(exponential * MEDIA_USAGE_RECONCILIATION_LIMITS.retryJitterRatio * Math.random());
	return Math.min(MEDIA_USAGE_RECONCILIATION_LIMITS.retryMaxSeconds, exponential + jitter);
}
/**
* Collects what identifies a failed query into one loggable object: the message,
* PostgreSQL's `code` and `detail`, the underlying cause and the stack.
*/
function mediaUsageErrorDetails(error) {
	if (!(error instanceof Error)) return error;
	return {
		message: error.message,
		..."code" in error && error.code !== void 0 ? { code: error.code } : {},
		..."detail" in error && error.detail !== void 0 ? { detail: error.detail } : {},
		cause: error.cause instanceof Error ? error.cause.message : error.cause,
		stack: error.stack
	};
}
var MEDIA_USAGE_WORK_PROCESSING_LIMITS = Object.freeze({
	candidatesPerTick: 1e3,
	leaseDurationSeconds: 1200,
	maxAttempts: 5,
	retryBaseSeconds: 30,
	retryMaxSeconds: 900,
	retryJitterRatio: .25
});
async function processMediaUsageWorkAfterWrite(db, collectionSlug, contentId) {
	if (!await isIncrementalCaptureActive(db)) return {
		outcome: "inactive",
		claimed: false
	};
	await new MediaUsageRepository(db).recoverIncrementalFinalizations();
	const repo = new MediaUsageWorkRepository(db);
	const work = await repo.findWorkForContent(collectionSlug, contentId);
	if (!work) return {
		outcome: "not_due",
		claimed: false
	};
	const claimed = await repo.claimWork({
		collectionId: work.collectionId,
		contentId: work.contentId,
		workVersion: work.workVersion,
		leaseDurationSeconds: MEDIA_USAGE_WORK_PROCESSING_LIMITS.leaseDurationSeconds
	});
	if (!claimed) return {
		outcome: "claim_lost",
		claimed: false
	};
	try {
		return (await runClaimedBatch(db, [claimed])).get(workResultKey(claimed)) ?? {
			outcome: "claim_lost",
			claimed: false
		};
	} catch (error) {
		console.error("[media-usage:work] Immediate processing failed:", mediaUsageErrorDetails(error));
		const outcome = (await repo.retryClaimedWorkBatch({
			work: [workLease(claimed)],
			errorCode: "MEDIA_USAGE_PROCESSING_FAILED",
			retryDelaySeconds: MEDIA_USAGE_WORK_PROCESSING_LIMITS.retryBaseSeconds,
			maxAttempts: MEDIA_USAGE_WORK_PROCESSING_LIMITS.maxAttempts
		})).get(workIdentityKey(claimed)) ?? "superseded";
		if (outcome === "failed") await new MediaUsageRepository(db).recordIncrementalFailure({
			collectionId: claimed.collectionId,
			collectionSlug: claimed.collectionSlug,
			contentId: claimed.contentId,
			workVersion: claimed.workVersion,
			errorCode: "MEDIA_USAGE_PROCESSING_FAILED"
		});
		return {
			outcome,
			claimed: true
		};
	}
}
async function processDueMediaUsageWork(db, options = {}) {
	const startedAt = Date.now();
	const result = {
		candidateCount: 0,
		claimedCount: 0,
		completedCount: 0,
		retryCount: 0,
		failedCount: 0,
		supersededCount: 0,
		obsoleteCount: 0,
		durationMs: 0
	};
	if (!options.activationKnownActive && !await isIncrementalCaptureActive(db)) {
		result.durationMs = Date.now() - startedAt;
		return result;
	}
	await new MediaUsageRepository(db).recoverIncrementalFinalizations();
	const repo = new MediaUsageWorkRepository(db);
	const candidates = await repo.claimDueWorkBatch({
		limit: MEDIA_USAGE_WORK_PROCESSING_LIMITS.candidatesPerTick,
		leaseDurationSeconds: MEDIA_USAGE_WORK_PROCESSING_LIMITS.leaseDurationSeconds
	});
	result.candidateCount = candidates.length > 0 || !await repo.hasNonterminalWork() ? candidates.length : 1;
	const processedBatch = await processClaimedCollections(db, candidates);
	for (const candidate of candidates) {
		const processed = processedBatch.get(workResultKey(candidate)) ?? {
			outcome: "claim_lost",
			claimed: false
		};
		if (processed.claimed) result.claimedCount++;
		if (processed.outcome === "completed") result.completedCount++;
		if (processed.outcome === "retry") result.retryCount++;
		if (processed.outcome === "failed") result.failedCount++;
		if (processed.outcome === "superseded") result.supersededCount++;
		if (processed.outcome === "obsolete") result.obsoleteCount++;
	}
	result.durationMs = Date.now() - startedAt;
	return result;
}
async function processClaimedCollections(db, candidates) {
	const processed = /* @__PURE__ */ new Map();
	const byCollection = /* @__PURE__ */ new Map();
	for (const candidate of candidates) {
		const key = collectionResultKey(candidate);
		const collection = byCollection.get(key) ?? [];
		collection.push(candidate);
		byCollection.set(key, collection);
	}
	for (const collection of byCollection.values()) try {
		for (const [key, result] of await runClaimedBatch(db, collection)) processed.set(key, result);
	} catch (error) {
		console.error("[media-usage:work] Collection processing failed:", mediaUsageErrorDetails(error));
		for (const [key, result] of await retryFailedClaimedCollection(db, collection)) processed.set(key, result);
	}
	return processed;
}
async function retryFailedClaimedCollection(db, candidates) {
	const transitioned = await new MediaUsageWorkRepository(db).retryClaimedWorkBatch({
		work: candidates.map(workLease),
		errorCode: "MEDIA_USAGE_PROCESSING_FAILED",
		retryDelaySeconds: MEDIA_USAGE_WORK_PROCESSING_LIMITS.retryBaseSeconds,
		maxAttempts: MEDIA_USAGE_WORK_PROCESSING_LIMITS.maxAttempts
	});
	const processed = /* @__PURE__ */ new Map();
	const failedCollectionIds = /* @__PURE__ */ new Set();
	for (const candidate of candidates) {
		const state = transitioned.get(workIdentityKey(candidate));
		if (state === "failed") failedCollectionIds.add(candidate.collectionId);
		processed.set(workResultKey(candidate), {
			outcome: state ?? "superseded",
			claimed: true
		});
	}
	await new MediaUsageRepository(db).recordIncrementalFailuresByCollection({
		collectionIds: [...failedCollectionIds],
		errorCode: "MEDIA_USAGE_PROCESSING_FAILED"
	});
	return processed;
}
async function runClaimedBatch(db, candidates) {
	const collectionSlug = candidates[0]?.collectionSlug;
	if (!collectionSlug) return /* @__PURE__ */ new Map();
	return withContentUsageCollectionLock(collectionSlug, () => isPostgres(db) ? withTransaction(db, (trx) => processClaimedBatch(trx, new MediaUsageWorkRepository(trx), candidates)) : processClaimedBatch(db, new MediaUsageWorkRepository(db), candidates));
}
async function processClaimedBatch(db, repo, candidates) {
	const results = /* @__PURE__ */ new Map();
	await repo.lockCollectionCoverage(candidates.map((candidate) => candidate.collectionId));
	const locked = await repo.lockClaimedWorkBatch(candidates.map(workLease));
	const owned = [];
	for (const candidate of candidates) if (locked.has(workIdentityKey(candidate))) owned.push(candidate);
	else results.set(workResultKey(candidate), {
		outcome: "superseded",
		claimed: true
	});
	const currentCollections = await findCurrentCollectionIdentities(db, owned);
	const current = [];
	const obsolete = [];
	for (const candidate of owned) if (currentCollections.has(collectionResultKey(candidate))) current.push(candidate);
	else obsolete.push(candidate);
	const obsoleteCompleted = await repo.completeWorkBatch(obsolete.map(workLease));
	for (const candidate of obsolete) results.set(workResultKey(candidate), {
		outcome: obsoleteCompleted.has(workIdentityKey(candidate)) ? "obsolete" : "superseded",
		claimed: true
	});
	if (current.length === 0) return results;
	const refreshes = await refreshContentMediaUsageForWorkBatch(db, current, {
		shouldContinue: canContinueBulkWork,
		collectionLocked: true
	});
	const successful = [];
	const unstarted = [];
	const failedRefreshes = [];
	for (const candidate of current) {
		const refresh = refreshes.get(contentRefreshKey(candidate.collectionId, candidate.contentId));
		if (refresh?.success) successful.push(candidate);
		else if (!refresh) unstarted.push(candidate);
		else failedRefreshes.push({
			candidate,
			refresh
		});
	}
	const terminalFailureCollections = /* @__PURE__ */ new Map();
	const failureGroups = /* @__PURE__ */ new Map();
	for (const failure of failedRefreshes) {
		const errorCode = processingErrorCode(failure.refresh.errorCode);
		const terminal = errorCode === "MEDIA_USAGE_RESOURCE_LIMIT" || failure.candidate.attemptCount + 1 >= MEDIA_USAGE_WORK_PROCESSING_LIMITS.maxAttempts;
		const delay = retryDelaySeconds(failure.candidate.attemptCount);
		const key = `${errorCode}\u0000${terminal ? "terminal" : String(delay)}`;
		const group = failureGroups.get(key) ?? {
			errorCode,
			retryDelaySeconds: delay,
			terminal,
			candidates: []
		};
		group.candidates.push(failure.candidate);
		failureGroups.set(key, group);
	}
	for (const group of failureGroups.values()) {
		const transitioned = await repo.retryClaimedWorkBatch({
			work: group.candidates.map(workLease),
			errorCode: group.errorCode,
			retryDelaySeconds: group.retryDelaySeconds,
			maxAttempts: group.terminal ? 1 : MEDIA_USAGE_WORK_PROCESSING_LIMITS.maxAttempts
		});
		for (const candidate of group.candidates) {
			const state = transitioned.get(workIdentityKey(candidate));
			if (state === "failed") {
				const collections = terminalFailureCollections.get(group.errorCode) ?? /* @__PURE__ */ new Set();
				collections.add(candidate.collectionId);
				terminalFailureCollections.set(group.errorCode, collections);
			}
			results.set(workResultKey(candidate), {
				outcome: state ?? "superseded",
				claimed: true
			});
		}
	}
	for (const [errorCode, collectionIds] of terminalFailureCollections) await new MediaUsageRepository(db).recordIncrementalFailuresByCollection({
		collectionIds: [...collectionIds],
		errorCode
	});
	const released = await repo.releaseClaimedWorkBatch(unstarted.map(workLease));
	for (const candidate of unstarted) results.set(workResultKey(candidate), {
		outcome: released.has(workIdentityKey(candidate)) ? "not_due" : "superseded",
		claimed: true
	});
	const usage = new MediaUsageRepository(db);
	const successfulByCollection = /* @__PURE__ */ new Map();
	for (const candidate of successful) {
		const key = collectionResultKey(candidate);
		const collection = successfulByCollection.get(key) ?? [];
		collection.push(candidate);
		successfulByCollection.set(key, collection);
	}
	const readyToComplete = [];
	const deferredCompletion = [];
	const lostFinalization = [];
	let pendingFinalizationQueries = 2;
	for (const collection of successfulByCollection.values()) {
		const first = collection[0];
		if (!first) continue;
		const metrics = getRequestContext()?.metrics;
		if (metrics && metrics.dbCount + pendingFinalizationQueries + 4 > 900) {
			deferredCompletion.push(...collection);
			continue;
		}
		if ((await usage.prepareIncrementalFinalization({
			collectionId: first.collectionId,
			collectionSlug: first.collectionSlug
		})).outcome !== "lost") {
			readyToComplete.push(...collection);
			pendingFinalizationQueries += 2;
			continue;
		}
		lostFinalization.push(...collection);
		pendingFinalizationQueries += 2;
	}
	const lostTransitions = await repo.retryClaimedWorkBatch({
		work: lostFinalization.map(workLease),
		errorCode: "MEDIA_USAGE_GENERATION_CONFLICT",
		retryDelaySeconds: MEDIA_USAGE_WORK_PROCESSING_LIMITS.retryBaseSeconds,
		maxAttempts: MEDIA_USAGE_WORK_PROCESSING_LIMITS.maxAttempts
	});
	const lostFailedCollections = /* @__PURE__ */ new Set();
	for (const candidate of lostFinalization) {
		const state = lostTransitions.get(workIdentityKey(candidate));
		if (state === "failed") lostFailedCollections.add(candidate.collectionId);
		results.set(workResultKey(candidate), {
			outcome: state ?? "superseded",
			claimed: true
		});
	}
	await usage.recordIncrementalFailuresByCollection({
		collectionIds: [...lostFailedCollections],
		errorCode: "MEDIA_USAGE_GENERATION_CONFLICT"
	});
	const deferred = await repo.releaseClaimedWorkBatch(deferredCompletion.map(workLease));
	for (const candidate of deferredCompletion) results.set(workResultKey(candidate), {
		outcome: deferred.has(workIdentityKey(candidate)) ? "not_due" : "superseded",
		claimed: true
	});
	const completed = await repo.completeWorkBatch(readyToComplete.map(workLease));
	const completedCollections = /* @__PURE__ */ new Map();
	for (const candidate of readyToComplete) {
		const didComplete = completed.has(workIdentityKey(candidate));
		results.set(workResultKey(candidate), {
			outcome: didComplete ? "completed" : "superseded",
			claimed: true
		});
		if (didComplete) completedCollections.set(collectionResultKey(candidate), candidate);
	}
	for (const collection of completedCollections.values()) await usage.recordIncrementalSuccess({
		collectionId: collection.collectionId,
		collectionSlug: collection.collectionSlug
	});
	return results;
}
async function findCurrentCollectionIdentities(db, candidates) {
	const identities = new Map(candidates.map((candidate) => [collectionResultKey(candidate), candidate]));
	const current = /* @__PURE__ */ new Set();
	for (const batch of chunkCollectionIds(Array.from(identities.values(), (item) => item.collectionId))) {
		const rows = await db.selectFrom("_emdash_collections").select(["id", "slug"]).where("id", "in", batch).execute();
		for (const row of rows) current.add(`${row.id}\u0000${row.slug}`);
	}
	return current;
}
function workLease(work) {
	if (!work.leaseToken) throw new Error("Claimed media usage work requires a lease token");
	return {
		collectionId: work.collectionId,
		contentId: work.contentId,
		workVersion: work.workVersion,
		leaseToken: work.leaseToken
	};
}
function workIdentityKey(work) {
	return `${work.collectionId}\u0000${work.contentId}\u0000${String(work.workVersion)}`;
}
function workResultKey(work) {
	return workIdentityKey(work);
}
function collectionResultKey(work) {
	return `${work.collectionId}\u0000${work.collectionSlug}`;
}
function chunkCollectionIds(ids) {
	const unique = [...new Set(ids)];
	const batches = [];
	for (let index = 0; index < unique.length; index += 50) batches.push(unique.slice(index, index + 50));
	return batches;
}
function canContinueBulkWork() {
	const metrics = getRequestContext()?.metrics;
	return !metrics || metrics.dbCount + 150 <= 900;
}
async function isIncrementalCaptureActive(db) {
	return (await db.selectFrom("_emdash_media_usage_activation").select("state").where("task_key", "=", "incremental_capture").executeTakeFirst())?.state === "active";
}
function retryDelaySeconds(attemptCount) {
	const exponential = Math.min(MEDIA_USAGE_WORK_PROCESSING_LIMITS.retryMaxSeconds, MEDIA_USAGE_WORK_PROCESSING_LIMITS.retryBaseSeconds * 2 ** attemptCount);
	const jitter = Math.floor(exponential * MEDIA_USAGE_WORK_PROCESSING_LIMITS.retryJitterRatio * Math.random());
	return Math.min(MEDIA_USAGE_WORK_PROCESSING_LIMITS.retryMaxSeconds, exponential + jitter);
}
function processingErrorCode(errorCode) {
	if (errorCode === "DRAFT_REVISION_NOT_FOUND" || errorCode === "DRAFT_REVISION_MISMATCH" || errorCode === "DRAFT_REVISION_INVALID") return "MEDIA_USAGE_SNAPSHOT_FAILED";
	if (errorCode === "CONTENT_USAGE_GENERATION_CONFLICT") return "MEDIA_USAGE_GENERATION_CONFLICT";
	if (errorCode === "CONTENT_USAGE_RESOURCE_LIMIT") return "MEDIA_USAGE_RESOURCE_LIMIT";
	return "MEDIA_USAGE_PROCESSING_FAILED";
}
var MEDIA_USAGE_MAINTENANCE_LIMITS = Object.freeze({
	eventQueryCeiling: 900,
	maxStepQueries: 150
});
var TASK_CLASSES = [
	"collection_deletion",
	"entry_work",
	"reconciliation"
];
async function runMediaUsageMaintenanceStep(db) {
	const activation = await db.selectFrom("_emdash_media_usage_activation").select(["state", "runtime_generation"]).where("task_key", "=", "incremental_capture").executeTakeFirst();
	if (activation?.state !== "active" || activation.runtime_generation !== 1) return runActivationStep(db);
	let blocked = false;
	let blockedReconciliation = false;
	let madeProgress = false;
	for (const taskClass of TASK_CLASSES) {
		const metrics = getRequestContext()?.metrics;
		if (metrics && !canStartMediaUsageMaintenanceStep(metrics)) return madeProgress ? {
			state: "progress",
			continuation: { kind: "immediate" }
		} : {
			state: "blocked",
			continuation: { kind: "immediate" }
		};
		const outcome = await runTaskClass(db, taskClass);
		if (outcome === "inactive") return inactiveResult();
		if (outcome === "progress") madeProgress = true;
		if (outcome === "blocked") {
			blocked = true;
			if (taskClass === "reconciliation") blockedReconciliation = true;
		}
	}
	if (madeProgress) return {
		state: "progress",
		continuation: { kind: "immediate" }
	};
	if (blockedReconciliation && await new MediaUsageReconciliationRepository(db).wakeDrainedBarrierCandidate()) return {
		state: "progress",
		continuation: { kind: "immediate" }
	};
	if (blocked) return {
		state: "blocked",
		continuation: {
			kind: "delayed",
			delaySeconds: 30
		}
	};
	return {
		state: "idle",
		continuation: { kind: "none" }
	};
}
/**
* Finish the pending deletion of a collection slug within this request, so the
* slug can be registered again. A call stops after about one maintenance step's
* queries, so a create request never waits on a large cleanup.
*
* - `pending`: it can't finish now, because another request holds its lease,
*   it is waiting out a retry, or this call's query window ran out. Progress
*   is checkpointed, so a later call continues where this one stopped.
* - `failed`: it ran out of attempts and stays until an operator retries it
*   by the deleted collection's ID.
*/
async function finishMediaUsageCollectionDeletion(db, collectionSlug) {
	const repository = new MediaUsageCollectionDeletionRepository(db);
	const metrics = getRequestContext()?.metrics;
	const firstQuery = metrics?.dbCount ?? 0;
	for (;;) {
		const deletion = await repository.findBySlug(collectionSlug);
		if (!deletion) return { state: "finished" };
		if (deletion.state === "failed") return {
			state: "failed",
			collectionId: deletion.collectionId
		};
		if (metrics && (metrics.dbCount - firstQuery >= MEDIA_USAGE_MAINTENANCE_LIMITS.maxStepQueries || !canStartMediaUsageMaintenanceStep(metrics))) return { state: "pending" };
		const outcome = await processMediaUsageCollectionDeletion(db, deletion);
		if (outcome === "failed") return {
			state: "failed",
			collectionId: deletion.collectionId
		};
		if (outcome !== "progress" && outcome !== "finalized") return { state: "pending" };
	}
}
async function runActivationStep(db) {
	try {
		const result = await continueMediaUsageActivation(db);
		if (result.outcome === "activating" || result.outcome === "active") return {
			state: "progress",
			continuation: { kind: "immediate" }
		};
		if (result.outcome === "lease_active" || result.outcome === "conflict") return {
			state: "blocked",
			continuation: {
				kind: "delayed",
				delaySeconds: 30
			}
		};
		return inactiveResult();
	} catch (error) {
		if (error instanceof MediaUsageActivationVersionMismatchError) return inactiveResult();
		throw error;
	}
}
async function runTaskClass(db, taskClass) {
	if (taskClass === "entry_work") {
		const result = await processDueMediaUsageWork(db, { activationKnownActive: true });
		if (result.claimedCount > 0) return "progress";
		return result.candidateCount > 0 ? "blocked" : "idle";
	}
	if (taskClass === "collection_deletion") {
		const result = await processDueMediaUsageCollectionDeletions(db);
		if (result.claimedCount > 0) return "progress";
		return result.candidateCount > 0 ? "blocked" : "idle";
	}
	const result = await processDueMediaUsageReconciliationDetailed(db, { activationKnownActive: true });
	if (result.outcome === "inactive") return "inactive";
	if (result.consumedUnit) return "progress";
	return result.outcome === "claim_lost" || result.hasDeferredCandidate ? "blocked" : "idle";
}
function inactiveResult() {
	return {
		state: "inactive",
		continuation: { kind: "none" }
	};
}
function canStartMediaUsageMaintenanceStep(metrics) {
	return metrics.dbCount + MEDIA_USAGE_MAINTENANCE_LIMITS.maxStepQueries <= MEDIA_USAGE_MAINTENANCE_LIMITS.eventQueryCeiling;
}
function f(property, codec = "text") {
	return {
		class: "field",
		property,
		codec
	};
}
function principal(property) {
	return {
		class: "principal",
		property,
		codec: "text"
	};
}
var EXCLUDED = { class: "excluded" };
var DERIVED = { class: "derived" };
var PORTABLE_TABLE_LIST = [
	{
		table: "_emdash_block_types",
		kind: "block_type",
		columns: {
			id: f("id"),
			slug: f("slug"),
			label: f("label"),
			description: f("description"),
			icon: f("icon"),
			category: f("category"),
			current_version: f("currentVersion", "integer"),
			source: f("source"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_block_type_versions",
		kind: "block_type_version",
		columns: {
			id: f("id"),
			block_type_id: f("blockTypeId"),
			version: f("version", "integer"),
			fields: f("fields", "json"),
			fingerprint: DERIVED,
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_collections",
		kind: "collection",
		columns: {
			id: f("id"),
			slug: f("slug"),
			label: f("label"),
			label_singular: f("labelSingular"),
			description: f("description"),
			icon: f("icon"),
			supports: f("supports", "json"),
			source: f("source"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt"),
			search_config: f("searchConfig", "json"),
			has_seo: f("hasSeo", "boolean"),
			url_pattern: f("urlPattern"),
			comments_enabled: f("commentsEnabled", "boolean"),
			comments_moderation: f("commentsModeration"),
			comments_closed_after_days: f("commentsClosedAfterDays", "integer"),
			comments_auto_approve_users: f("commentsAutoApproveUsers", "boolean"),
			hidden: f("hidden", "boolean"),
			sort_order: f("sortOrder", "integer"),
			admin_config: f("adminConfig", "json"),
			title_field: f("titleField"),
			date_field: f("dateField"),
			routable: f("routable", "boolean"),
			edit_locking: f("editLocking", "boolean"),
			nav_group: f("navGroup")
		}
	},
	{
		table: "_emdash_fields",
		kind: "field",
		columns: {
			id: f("id"),
			collection_id: f("collectionId"),
			slug: f("slug"),
			label: f("label"),
			type: f("type"),
			column_type: f("columnType"),
			required: f("required", "boolean"),
			unique: f("unique", "boolean"),
			default_value: f("defaultValue", "json"),
			validation: f("validation", "json"),
			widget: f("widget"),
			options: f("options", "json"),
			sort_order: f("sortOrder", "integer"),
			created_at: f("createdAt"),
			searchable: f("searchable", "boolean"),
			translatable: f("translatable", "boolean"),
			indexed: f("indexed", "boolean")
		}
	},
	{
		table: "_emdash_taxonomy_defs",
		kind: "taxonomy_def",
		columns: {
			id: f("id"),
			name: f("name"),
			label: f("label"),
			label_singular: f("labelSingular"),
			hierarchical: f("hierarchical", "boolean"),
			collections: f("collections", "json"),
			created_at: f("createdAt"),
			locale: f("locale"),
			translation_group: f("translationGroup")
		}
	},
	{
		table: "_emdash_relations",
		kind: "relation",
		columns: {
			id: f("id"),
			slug: f("slug"),
			parent_collection: f("parentCollection"),
			child_collection: f("childCollection"),
			parent_label: f("parentLabel"),
			child_label: f("childLabel"),
			parent_label_singular: f("parentLabelSingular"),
			child_label_singular: f("childLabelSingular"),
			max_children_per_parent: f("maxChildrenPerParent", "integer"),
			max_parents_per_child: f("maxParentsPerChild", "integer"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_byline_fields",
		kind: "byline_field",
		columns: {
			id: f("id"),
			slug: f("slug"),
			label: f("label"),
			type: f("type"),
			required: f("required", "boolean"),
			translatable: f("translatable", "boolean"),
			validation: f("validation", "json"),
			sort_order: f("sortOrder", "integer"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "media_folders",
		kind: "media_folder",
		columns: {
			id: f("id"),
			name: f("name"),
			name_key: f("nameKey")
		}
	},
	{
		table: "media",
		kind: "media",
		columns: {
			id: f("id"),
			filename: f("filename"),
			mime_type: f("mimeType"),
			size: f("size", "integer"),
			width: f("width", "integer"),
			height: f("height", "integer"),
			focal_x: f("focalX", "real"),
			focal_y: f("focalY", "real"),
			alt: f("alt"),
			caption: f("caption"),
			storage_key: { class: "targetLocal" },
			content_hash: DERIVED,
			status: DERIVED,
			blurhash: f("blurhash"),
			dominant_color: f("dominantColor"),
			created_at: f("createdAt"),
			author_id: principal("authorPrincipal"),
			folder_id: f("folderId")
		}
	},
	{
		table: "taxonomies",
		kind: "term",
		columns: {
			id: f("id"),
			name: f("name"),
			slug: f("slug"),
			label: f("label"),
			parent_id: f("parentId"),
			data: f("data", "json"),
			locale: f("locale"),
			translation_group: f("translationGroup"),
			sort_order: f("sortOrder", "integer")
		}
	},
	{
		table: "_emdash_bylines",
		kind: "byline",
		columns: {
			id: f("id"),
			slug: f("slug"),
			display_name: f("displayName"),
			bio: f("bio"),
			avatar_media_id: f("avatarMediaId"),
			website_url: f("websiteUrl"),
			user_id: principal("userPrincipal"),
			is_guest: f("isGuest", "boolean"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt"),
			locale: f("locale"),
			translation_group: f("translationGroup")
		}
	},
	{
		table: "_emdash_byline_field_values",
		kind: "byline_field_value",
		columns: {
			byline_id: f("bylineId"),
			field_id: f("fieldId"),
			value: f("value", "json"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_byline_field_group_values",
		kind: "byline_field_group_value",
		columns: {
			translation_group: f("bylineGroup"),
			field_id: f("fieldId"),
			value: f("value", "json"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "revisions",
		kind: "revision",
		columns: {
			id: f("id"),
			collection: f("collection"),
			entry_id: f("entryId"),
			data: f("data", "json"),
			author_id: principal("authorPrincipal"),
			created_at: f("createdAt"),
			kind: EXCLUDED,
			edited_by: EXCLUDED
		}
	},
	{
		table: "content_taxonomies",
		kind: "content_term",
		columns: {
			collection: f("collection"),
			entry_id: f("entryGroup"),
			taxonomy_id: f("termGroup"),
			status: EXCLUDED,
			scheduled_at: EXCLUDED,
			deleted_at: EXCLUDED,
			locale: EXCLUDED,
			published_at: EXCLUDED,
			created_at: EXCLUDED
		}
	},
	{
		table: "_emdash_content_bylines",
		kind: "content_byline",
		columns: {
			id: f("id"),
			collection_slug: f("collection"),
			content_id: f("entryId"),
			byline_id: f("bylineGroup"),
			sort_order: f("sortOrder", "integer"),
			role_label: f("roleLabel"),
			created_at: f("createdAt")
		}
	},
	{
		table: "_emdash_content_references",
		kind: "content_reference",
		columns: {
			id: f("id"),
			relation_id: f("relationId"),
			parent_group: f("parentGroup"),
			child_group: f("childGroup"),
			sort_order: f("sortOrder", "integer"),
			created_at: f("createdAt")
		}
	},
	{
		table: "_emdash_seo",
		kind: "seo",
		columns: {
			collection: f("collection"),
			content_id: f("entryId"),
			seo_title: f("seoTitle"),
			seo_description: f("seoDescription"),
			seo_image: {
				class: "mediaRef",
				property: "seoImage",
				codec: "text"
			},
			seo_canonical: f("seoCanonical"),
			seo_no_index: f("seoNoIndex", "boolean"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_menus",
		kind: "menu",
		columns: {
			id: f("id"),
			name: f("name"),
			label: f("label"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt"),
			locale: f("locale"),
			translation_group: f("translationGroup")
		}
	},
	{
		table: "_emdash_menu_items",
		kind: "menu_item",
		columns: {
			id: f("id"),
			menu_id: f("menuId"),
			parent_id: f("parentId"),
			sort_order: f("sortOrder", "integer"),
			type: f("type"),
			reference_collection: f("referenceCollection"),
			reference_id: f("referenceGroup"),
			custom_url: f("customUrl"),
			label: f("label"),
			title_attr: f("titleAttr"),
			target: f("target"),
			css_classes: f("cssClasses"),
			created_at: f("createdAt"),
			locale: f("locale"),
			translation_group: f("translationGroup")
		}
	},
	{
		table: "_emdash_widget_areas",
		kind: "widget_area",
		columns: {
			id: f("id"),
			name: f("name"),
			label: f("label"),
			description: f("description"),
			created_at: f("createdAt")
		}
	},
	{
		table: "_emdash_widgets",
		kind: "widget",
		columns: {
			id: f("id"),
			area_id: f("areaId"),
			sort_order: f("sortOrder", "integer"),
			type: f("type"),
			title: f("title"),
			content: f("content", "json"),
			menu_name: f("menuName"),
			component_id: f("componentId"),
			component_props: f("componentProps", "json"),
			created_at: f("createdAt")
		}
	},
	{
		table: "_emdash_sections",
		kind: "section",
		columns: {
			id: f("id"),
			slug: f("slug"),
			title: f("title"),
			description: f("description"),
			keywords: f("keywords", "json"),
			content: f("content", "json"),
			preview_media_id: f("previewMediaId"),
			source: f("source"),
			theme_id: f("themeId"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_redirects",
		kind: "redirect",
		columns: {
			id: f("id"),
			source: f("source"),
			destination: f("destination"),
			type: f("type", "integer"),
			is_pattern: f("isPattern", "boolean"),
			enabled: f("enabled", "boolean"),
			hits: EXCLUDED,
			last_hit_at: EXCLUDED,
			group_name: f("groupName"),
			auto: f("auto", "boolean"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt"),
			config_revision: DERIVED,
			source_guard: DERIVED,
			write_generation: DERIVED
		}
	},
	{
		table: "_emdash_comments",
		kind: "comment",
		columns: {
			id: f("id"),
			collection: f("collection"),
			content_id: f("entryId"),
			parent_id: f("parentId"),
			author_name: f("authorName"),
			author_email: f("authorEmail"),
			author_user_id: principal("authorPrincipal"),
			body: f("body"),
			status: f("status"),
			ip_hash: EXCLUDED,
			user_agent: EXCLUDED,
			moderation_metadata: f("moderationMetadata", "json"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_comment_reactions",
		kind: "comment_reaction",
		columns: {
			id: f("id"),
			comment_id: f("commentId"),
			reaction: f("reaction"),
			voter_hash: { class: "randomized" },
			created_at: f("createdAt")
		}
	},
	{
		table: "options",
		kind: "setting",
		columns: {
			name: f("id"),
			value: f("value", "json"),
			revision: DERIVED
		}
	}
];
var PORTABLE_TABLES = Object.freeze(PORTABLE_TABLE_LIST);
/** Standard columns of every `ec_*` content table (kind `entry`). */
var CONTENT_TABLE_COLUMNS = Object.freeze({
	id: f("id"),
	slug: f("slug"),
	status: f("status"),
	author_id: principal("authorPrincipal"),
	primary_byline_id: f("primaryBylineGroup"),
	created_at: f("createdAt"),
	updated_at: f("updatedAt"),
	published_at: f("publishedAt"),
	scheduled_at: f("scheduledAt"),
	deleted_at: f("deletedAt"),
	version: f("version", "integer"),
	live_revision_id: f("liveRevisionId"),
	draft_revision_id: f("draftRevisionId"),
	locale: f("locale"),
	translation_group: f("translationGroup")
});
Object.freeze({
	users: "auth",
	credentials: "auth",
	auth_tokens: "auth",
	oauth_accounts: "auth",
	allowed_domains: "auth",
	auth_challenges: "auth",
	_emdash_api_tokens: "auth",
	_emdash_oauth_tokens: "auth",
	_emdash_oauth_clients: "auth",
	_emdash_authorization_codes: "auth",
	_emdash_device_codes: "auth",
	_emdash_rate_limits: "runtime",
	_emdash_entry_locks: "runtime",
	_emdash_rooms: "runtime",
	_emdash_room_updates: "runtime",
	_emdash_editorial_threads: "editorial",
	_emdash_editorial_comments: "editorial",
	_emdash_cron_tasks: "runtime",
	_emdash_redirect_write_lock: "runtime",
	_emdash_redirect_state: "derived",
	_emdash_redirect_artifacts: "derived",
	_emdash_redirect_generation_artifacts: "derived",
	_emdash_404_log: "runtime",
	_emdash_revision_prune_queue: "runtime",
	_emdash_media_upload_attempts: "runtime",
	_emdash_media_usage: "derived",
	_emdash_media_usage_sources: "derived",
	_emdash_media_usage_cleanup: "runtime",
	_emdash_media_usage_cleanup_fence: "runtime",
	_emdash_media_usage_generation_writes: "runtime",
	_emdash_media_usage_index_status: "derived",
	_emdash_media_usage_activation: "runtime",
	_emdash_media_usage_work: "runtime",
	_emdash_media_usage_collection_deletions: "runtime",
	_emdash_media_usage_reconciliations: "runtime",
	_emdash_taxonomy_def_groups: "derived",
	audit_logs: "audit",
	_emdash_migrations: "migrations",
	_emdash_migrations_lock: "migrations",
	_plugin_storage: "plugin",
	_plugin_state: "plugin",
	_plugin_indexes: "plugin"
});
Object.freeze([
	"_emdash_fts_",
	"_emdash_transfer_",
	"_plugin_",
	"sqlite_"
]);
var PORTABLE_BY_TABLE = new Map(PORTABLE_TABLES.map((spec) => [spec.table, spec]));
var PORTABLE_BY_KIND = new Map(PORTABLE_TABLES.map((spec) => [spec.kind, spec]));
function isContentTableName(table) {
	return table.startsWith("ec_");
}
function getPortableTableSpec(table) {
	return PORTABLE_BY_TABLE.get(table);
}
/** The table for a kind; `entry` lives in `ec_*` tables and `principal` in none. */
function getPortableTableSpecForKind(kind) {
	return PORTABLE_BY_KIND.get(kind);
}
/**
* Column classification for a table in `db`. For an `ec_*` table the
* standard columns come from {@link CONTENT_TABLE_COLUMNS} and each column
* named by a registered field of that collection is a generic `field`
* (property = field slug, codec from the field's column type).
*/
async function getColumnSpecs(db, table) {
	const spec = PORTABLE_BY_TABLE.get(table);
	if (spec) return spec.columns;
	if (!isContentTableName(table)) throw new TransferError("TRANSFER_SCHEMA_UNCLASSIFIED", "Table is not portable", { detail: { table } });
	const slug = table.slice(3);
	validateIdentifier(slug, "collection slug");
	return contentColumnSpecs(await db.selectFrom("_emdash_fields").innerJoin("_emdash_collections", "_emdash_collections.id", "_emdash_fields.collection_id").select([
		"_emdash_fields.slug as slug",
		"_emdash_fields.column_type as column_type",
		"_emdash_fields.type as type",
		"_emdash_fields.validation as validation"
	]).where("_emdash_collections.slug", "=", slug).execute(), await listTableColumns(db, table));
}
/**
* Column classification of an `ec_*` table from its collection's registered
* fields and the table's declared columns (see {@link getColumnSpecs}).
*
* A storage-less field's values are content references, not a column. A
* column left under its slug from before the field was bound is excluded.
*/
function contentColumnSpecs(fields, tableColumns) {
	const declared = new Map(tableColumns.map((column) => [column.name, column.type.toLowerCase()]));
	const columns = { ...CONTENT_TABLE_COLUMNS };
	for (const field of fields) {
		if (Object.hasOwn(columns, field.slug)) continue;
		if (isStoragelessFieldRow(field)) {
			columns[field.slug] = EXCLUDED;
			continue;
		}
		let codec = codecForColumnType(field.column_type);
		if (codec === "nativeJson" && !JSON_COLUMN_TYPES.has(declared.get(field.slug) ?? "")) codec = "json";
		columns[field.slug] = f(field.slug, codec);
	}
	return columns;
}
var JSON_COLUMN_TYPES = /* @__PURE__ */ new Set(["json", "jsonb"]);
function codecForColumnType(columnType) {
	switch (columnType) {
		case "INTEGER": return "integer";
		case "REAL": return "real";
		case "JSON": return "nativeJson";
		default: return "text";
	}
}
/** Columns present in `table` that the registry does not classify. */
async function listUnclassifiedColumns(db, table) {
	const specs = await getColumnSpecs(db, table);
	return (await listTableColumns(db, table)).map((column) => column.name).filter((name) => !Object.hasOwn(specs, name));
}
/**
* Throw `TRANSFER_SCHEMA_UNCLASSIFIED` unless every column of `table` is
* classified. Readers call this before reading a table so an unclassified
* column is never silently dropped from (or leaked into) a package.
*/
async function assertColumnCoverage(db, table) {
	assertCoverage(table, await listUnclassifiedColumns(db, table));
}
/** {@link assertColumnCoverage} for a table whose columns and specs are already loaded. */
function assertLoadedColumnCoverage(table, specs, tableColumns) {
	assertCoverage(table, tableColumns.map((column) => column.name).filter((name) => !Object.hasOwn(specs, name)));
}
function assertCoverage(table, unclassified) {
	if (unclassified.length > 0) throw new TransferError("TRANSFER_SCHEMA_UNCLASSIFIED", `Table ${table} has columns without a transfer classification`, { detail: {
		table,
		columns: unclassified.join(",")
	} });
}
/**
* The single decoding and encoding path between database column values and
* record property values. Exporter readers, verification, and importer
* writers must all go through these functions so a value read on one dialect
* and written on another round-trips to the same record value.
*
* Rules:
* - SQL `NULL` decodes to `undefined` (the property is omitted) and
*   `undefined`/`null` encode to `NULL`.
* - `boolean`: 0/1 integers ↔ booleans (any non-zero number decodes to true).
* - `integer`: numbers, and Postgres `bigint` strings, decode to numbers when
*   they are safe integers. Any other value (non-numeric text a SQLite column
*   may hold) decodes to itself.
* - `real`: numbers. On Postgres, `real` is float4 and node-pg renders it
*   with float4 precision (`0.1`), which differs from the float4 value itself
*   (`Math.fround(0.1)`). Select REAL columns with {@link selectColumn}, which
*   casts to float8 on Postgres, so the decoded number is exactly the stored
*   float4 value.
* - `json` (JSON held in a TEXT column): the parsed value; text that is not
*   valid JSON decodes to the text itself. Encoding always writes
*   `JSON.stringify`, so raw text that is not JSON is stored as a JSON
*   string: EmDash parses these columns as JSON when it reads them.
* - `nativeJson` (a column declared `json`: `ec_*` JSON fields): on
*   Postgres, node-pg returns the parsed value; on SQLite the column has
*   NUMERIC affinity, so numbers come back as numbers and everything else as
*   text decoded like `json`. Encoding on Postgres is always
*   `JSON.stringify`; on SQLite numbers are written as numbers and the rest
*   like `json`.
* - `text`: strings verbatim.
* - A JSON `null` decodes like SQL `NULL` (absent): node-pg cannot tell them
*   apart in a `json` column, so neither dialect does. A NOT NULL JSON
*   column can only hold JSON `null` for an absent value, so encoding for
*   one (`notNull`) writes JSON `null`.
*
* Invariant: for every value `v` produced by `decodeColumn`,
* `decodeColumn(encodeColumn(v))` on either dialect yields `v`.
*/
var SAFE_INTEGER_TEXT = /^-?\d+$/;
function dialectOf(source) {
	return typeof source === "string" ? source : detectDialect(source);
}
function tryParseJson(text) {
	try {
		return {
			ok: true,
			value: JSON.parse(text)
		};
	} catch {
		return { ok: false };
	}
}
function invalid(codec, reason) {
	return new TransferError("TRANSFER_RECORD_INVALID", "Value cannot be stored in its column", { detail: {
		codec,
		reason
	} });
}
/** Decode one raw column value. Returns `undefined` for SQL `NULL`. */
function decodeColumn(source, codec, raw) {
	if (raw === null || raw === void 0) return void 0;
	const dialect = dialectOf(source);
	switch (codec) {
		case "text": return raw;
		case "boolean":
			if (typeof raw === "number") return raw !== 0;
			if (typeof raw === "bigint") return raw !== 0n;
			if (typeof raw === "string" && SAFE_INTEGER_TEXT.test(raw)) return Number(raw) !== 0;
			if (typeof raw === "boolean") return raw;
			return raw;
		case "integer":
			if (typeof raw === "bigint") return Number.isSafeInteger(Number(raw)) ? Number(raw) : String(raw);
			if (typeof raw === "string" && SAFE_INTEGER_TEXT.test(raw)) {
				const value = Number(raw);
				return Number.isSafeInteger(value) ? value : raw;
			}
			return raw;
		case "real":
			if (typeof raw === "string" && dialect === "postgres") return Number(raw);
			return raw;
		case "json":
			if (typeof raw !== "string") return raw;
			return decodeJsonText(raw);
		case "nativeJson":
			if (dialect === "postgres") return raw;
			if (typeof raw !== "string") return raw;
			return decodeJsonText(raw);
	}
}
function decodeJsonText(text) {
	const parsed = tryParseJson(text);
	if (!parsed.ok) return text;
	return parsed.value === null ? void 0 : parsed.value;
}
/**
* Encode one record value for a column. Returns `null` for an absent value,
* or JSON `null` when `notNull` is set for a JSON column.
*/
function encodeColumn(source, codec, value, options = {}) {
	if (value === void 0 || value === null) return options.notNull && (codec === "json" || codec === "nativeJson") ? "null" : null;
	const dialect = dialectOf(source);
	switch (codec) {
		case "text":
			if (typeof value !== "string") throw invalid(codec, "expected a string");
			return value;
		case "boolean":
			if (typeof value !== "boolean") throw invalid(codec, "expected a boolean");
			return value ? 1 : 0;
		case "integer":
			if (typeof value === "number") {
				if (!Number.isSafeInteger(value)) throw invalid(codec, "expected an integer");
				return value;
			}
			if (typeof value === "string" && dialect === "sqlite") return value;
			throw invalid(codec, "expected an integer");
		case "real":
			if (typeof value === "number") {
				if (!Number.isFinite(value)) throw invalid(codec, "expected a finite number");
				return value;
			}
			if (typeof value === "string" && dialect === "sqlite") return value;
			throw invalid(codec, "expected a number");
		case "json": return encodeJsonText(value);
		case "nativeJson":
			if (dialect === "postgres") return JSON.stringify(value);
			if (typeof value === "number") return value;
			return encodeJsonText(value);
	}
}
function encodeJsonText(value) {
	const text = JSON.stringify(value);
	if (text === void 0) throw invalid("json", "value is not JSON");
	return text;
}
/**
* Select expression for a column, aliased to the column name. REAL columns
* are cast to float8 on Postgres (see the module comment).
*/
function selectColumn(source, column, codec) {
	if (codec === "real" && dialectOf(source) === "postgres") return sql`${sql.ref(column)}::float8`.as(column);
	return sql`${sql.ref(column)}`.as(column);
}
function propertyOf(spec) {
	return "property" in spec ? {
		property: spec.property,
		codec: spec.codec
	} : null;
}
/**
* Select expressions for every exported column of a table (columns whose
* class has a property), in `specs` order.
*/
function selectExportedColumns(source, specs) {
	const expressions = [];
	for (const [column, spec] of Object.entries(specs)) {
		const mapped = propertyOf(spec);
		if (mapped) expressions.push(selectColumn(source, column, mapped.codec));
	}
	return expressions;
}
/** Decode a row into record properties; NULL columns are omitted. */
function decodeRow(source, specs, row) {
	const dialect = dialectOf(source);
	const properties = {};
	for (const [column, spec] of Object.entries(specs)) {
		const mapped = propertyOf(spec);
		if (!mapped || !Object.hasOwn(row, column)) continue;
		const value = decodeColumn(dialect, mapped.codec, row[column]);
		if (value !== void 0) properties[mapped.property] = value;
	}
	return properties;
}
/** Whether an `ec_*` column is a field column rather than a standard column. */
function isContentFieldColumn(column) {
	return !Object.hasOwn(CONTENT_TABLE_COLUMNS, column);
}
/**
* Decode an `ec_*` row into the standard entry properties and the `fields`
* map (field slug → value). `specs` comes from `getColumnSpecs`.
*/
function decodeContentRow(source, specs, row) {
	const standard = {};
	const fieldSpecs = {};
	for (const [column, spec] of Object.entries(specs)) if (isContentFieldColumn(column)) fieldSpecs[column] = spec;
	else standard[column] = spec;
	return {
		properties: decodeRow(source, standard, row),
		fields: decodeRow(source, fieldSpecs, row)
	};
}
/** Codecs of the columns a record carries (`field`, `principal`, `mediaRef`). */
function recordCodecs(columns) {
	const codecs = {};
	for (const [column, spec] of Object.entries(columns)) if ("property" in spec) codecs[column] = spec.codec;
	return codecs;
}
/**
* The row for `record` over every column the record carries. `record` must
* already be in target form: placeholders resolved and principals mapped.
*/
function encodeRecord(db, columns, record, location) {
	const row = {};
	for (const [column, spec] of Object.entries(columns)) {
		if (!("property" in spec)) continue;
		row[column] = encodeValue(db, spec.codec, Object.hasOwn(record, spec.property) ? record[spec.property] : void 0, {
			...location,
			column
		});
	}
	return row;
}
/** `encodeColumn`, with the record and column named in a failure. */
function encodeValue(db, codec, value, location, options = {}) {
	try {
		return encodeColumn(db, codec, value, options);
	} catch (error) {
		if (!isTransferError(error)) throw error;
		throw new TransferError(error.code, "Record value does not fit its target column", {
			detail: {
				...location,
				...error.detail
			},
			cause: error
		});
	}
}
function comparable(db, codec, raw, options) {
	const value = decodeColumn(db, codec, options.encoded && codec === "nativeJson" && isPostgres(db) && typeof raw === "string" ? JSON.parse(raw) : raw);
	if (value === void 0) return void 0;
	if (options.float4 && codec === "real" && typeof value === "number") return canonicalJson(Math.fround(value));
	return canonicalJson(value);
}
/**
* The first column (in `codecs` order) where the stored row differs from the
* row the importer encoded, or null when they are equal over those columns.
* Postgres returns `json` columns parsed, so an encoded `nativeJson` value is
* parsed before it is compared.
*/
function firstDifference(db, codecs, encoded, stored, options) {
	for (const [column, codec] of Object.entries(codecs)) if (comparable(db, codec, encoded[column], {
		...options,
		encoded: true
	}) !== comparable(db, codec, stored[column], {
		...options,
		encoded: false
	})) return column;
	return null;
}
/**
* Parameter-bounded multi-row statements over tables named at runtime.
*
* Table and column names come from the column registry or from validated
* collection and field slugs; every value is a bound parameter. Each
* statement binds at most `TRANSFER_LIMITS.d1BindParameters` values.
*/
var TABLE_NAME = /^_?[a-z][a-z0-9_]*$/;
function tableRef(table) {
	if (!TABLE_NAME.test(table)) throw new Error(`Invalid table name ${table}`);
	return sql.ref(table);
}
function columnRef(column) {
	validateIdentifier(column, "column");
	return sql.ref(column);
}
/**
* Insert `rows` (all with exactly `columns`) in statements of at most
* `rowsPerInsert(columns.length)` rows. Returns the number of rows the
* statements inserted or updated.
*/
async function insertRows(db, table, columns, rows, conflict = { type: "nothing" }) {
	const perStatement = rowsPerInsert(columns.length);
	if (perStatement === 0) throw new Error(`Too many columns for one insert into ${table}`);
	const columnList = sql.join(columns.map(columnRef));
	const onConflict = conflict.type === "nothing" ? sql`ON CONFLICT DO NOTHING` : sql`ON CONFLICT (${sql.join(conflict.target.map(columnRef))}) DO UPDATE SET ${sql.join(conflict.update.map((column) => sql`${columnRef(column)} = excluded.${columnRef(column)}`))}`;
	let written = 0;
	for (const batch of chunks([...rows], perStatement)) {
		const values = sql.join(batch.map((row) => sql`(${sql.join(columns.map((column) => row[column] ?? null))})`));
		const result = await sql`INSERT INTO ${tableRef(table)} (${columnList}) VALUES ${values} ${onConflict}`.execute(db);
		written += Number(result.numAffectedRows ?? 0n);
	}
	return written;
}
/** Rows of `table` whose `keyColumns` equal one of `keys`. */
async function selectByKeys(db, table, keyColumns, keys) {
	const perStatement = Math.max(1, Math.floor(TRANSFER_LIMITS.d1BindParameters / keyColumns.length));
	const result = [];
	for (const batch of chunks([...keys], perStatement)) {
		const [only] = keyColumns;
		const where = keyColumns.length === 1 && only !== void 0 ? sql`${columnRef(only)} IN (${sql.join(batch.map((key) => key[only] ?? null))})` : sql.join(batch.map((key) => sql`(${sql.join(keyColumns.map((column) => sql`${columnRef(column)} = ${key[column] ?? null}`), sql` AND `)})`), sql` OR `);
		const rows = await sql`SELECT * FROM ${tableRef(table)} WHERE ${where}`.execute(db);
		result.push(...rows.rows);
	}
	return result;
}
/**
* Set `columns` of the row whose `keyColumn` equals `key`, in statements of
* at most `d1BindParameters - 1` columns.
*/
async function updateColumns(db, table, keyColumn, key, row, columns) {
	let statements = 0;
	for (const batch of chunks([...columns], TRANSFER_LIMITS.d1BindParameters - 1)) {
		const assignments = sql.join(batch.map((column) => sql`${columnRef(column)} = ${row[column] ?? null}`));
		await sql`UPDATE ${tableRef(table)} SET ${assignments} WHERE ${columnRef(keyColumn)} = ${key}`.execute(db);
		statements++;
	}
	return statements;
}
/** Statements `insertRows` + `selectByKeys` need for `count` rows. */
function estimateStatements(count, columns, keyColumns = 1) {
	const perInsert = Math.max(1, rowsPerInsert(columns));
	const perSelect = Math.max(1, Math.floor(TRANSFER_LIMITS.d1BindParameters / keyColumns));
	return Math.ceil(count / perInsert) + Math.ceil(count / perSelect);
}
var registry_exports = /* @__PURE__ */ __exportAll({
	SchemaError: () => SchemaError,
	SchemaRegistry: () => SchemaRegistry,
	buildSeedCollectionCaptureFingerprint: () => buildSeedCollectionCaptureFingerprint
});
var EC_PREFIX_PATTERN = /^ec_/;
var SINGLE_QUOTE_PATTERN = /'/g;
var UNDERSCORE_PATTERN = /_/g;
var WORD_BOUNDARY_PATTERN = /\b\w/g;
var FIELD_ID_PATTERN = /^[0-9A-Z]{26}$/;
/** Valid column types for runtime validation */
var COLUMN_TYPES = /* @__PURE__ */ new Set([
	"TEXT",
	"REAL",
	"INTEGER",
	"JSON"
]);
var COLUMN_TYPE_TO_DATA_TYPE = {
	TEXT: "text",
	REAL: "real",
	INTEGER: "integer",
	JSON: "json"
};
var TEXT_ALIAS_FIELD_TYPES = /* @__PURE__ */ new Set([
	"string",
	"text",
	"slug"
]);
var SYSTEM_DATE_FIELDS = /* @__PURE__ */ new Set([
	"publishedAt",
	"createdAt",
	"updatedAt"
]);
/** Field types usable as a `titleField` — plain text that reads well as a title. */
var TITLE_FIELD_TYPES = /* @__PURE__ */ new Set([
	"string",
	"text",
	"slug"
]);
/** Valid collection source prefixes/values */
var VALID_SOURCES = /* @__PURE__ */ new Set([
	"manual",
	"discovered",
	"seed"
]);
function isCollectionSource(value) {
	return VALID_SOURCES.has(value) || value.startsWith("template:") || value.startsWith("import:");
}
function isFieldType(value) {
	return value in FIELD_TYPE_TO_COLUMN;
}
function isColumnType(value) {
	return COLUMN_TYPES.has(value);
}
var REPEATER_SUB_FIELD_TYPE_SET = new Set(REPEATER_SUB_FIELD_TYPES);
function findUnsupportedRepeaterSubFieldType(validation) {
	if (!validation || typeof validation !== "object") return void 0;
	const subFields = "subFields" in validation ? validation.subFields : void 0;
	if (!Array.isArray(subFields)) return void 0;
	for (const [index, subField] of subFields.entries()) {
		if (!subField || typeof subField !== "object") continue;
		const type = "type" in subField ? subField.type : void 0;
		if (typeof type === "string" && !REPEATER_SUB_FIELD_TYPE_SET.has(type)) return {
			type,
			path: `validation.subFields[${index}].type`
		};
	}
}
var VALID_COLLECTION_SUPPORTS = /* @__PURE__ */ new Set([
	"drafts",
	"revisions",
	"preview",
	"scheduling",
	"no-scheduling",
	"search",
	"seo"
]);
var SEED_FIELD_INSERT_BATCH_SIZE = 6;
/**
* Collection ordering shared by every list read: explicit `sort_order`
* first (ascending), then alphabetically by slug.
*/
var collectionOrder = sql`coalesce(sort_order, ${sql.lit(0x7fffffff)})`;
function assertIndexableField(field, indexed, slug) {
	if (!indexed) return;
	if (!isIndexableFieldType(field.type)) throw new SchemaError(`Field "${slug}" cannot be indexed because type "${field.type}" is not a scalar query type`, "FIELD_NOT_INDEXABLE");
	if (isStoragelessField(field)) throw new SchemaError(`Field "${slug}" cannot be indexed because it stores no column to index`, "FIELD_NOT_INDEXABLE");
}
/** A field record's `validation`, which the package carries as any JSON value. */
function importFieldValidation(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return void 0;
	return value;
}
function isCollectionSupport(value) {
	return typeof value === "string" && VALID_COLLECTION_SUPPORTS.has(value);
}
/**
* Parse a collection's `supports` column (stored as a JSON array of
* CollectionSupport keys). Unknown/invalid entries are filtered out so the
* runtime value matches the declared `CollectionSupport[]` type.
*
* Throws on malformed JSON so corruption surfaces loudly; returns an empty
* array only for explicitly null/empty values or non-array JSON.
*/
function parseSupports(raw) {
	if (!raw) return [];
	const parsed = JSON.parse(raw);
	if (!Array.isArray(parsed)) return [];
	return parsed.filter(isCollectionSupport);
}
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function parseCollectionAdmin(raw) {
	if (!raw) return void 0;
	const parsed = JSON.parse(raw);
	if (!isRecord(parsed)) return void 0;
	const listColumns = parsed.listColumns;
	return {
		listColumns: Array.isArray(listColumns) ? listColumns.filter((value) => typeof value === "string") : void 0,
		quickCreate: typeof parsed.quickCreate === "boolean" ? parsed.quickCreate : void 0
	};
}
async function buildSeedCollectionCaptureFingerprint(input, fields) {
	const supports = input.supports ?? ["drafts", "revisions"];
	const hasSeo = input.hasSeo ?? supports.includes("seo") ?? false;
	let maxSortOrder = -1;
	const definitions = fields.map((field) => {
		const sortOrder = field.sortOrder ?? maxSortOrder + 1;
		maxSortOrder = Math.max(maxSortOrder, sortOrder);
		return {
			slug: field.slug,
			label: field.label,
			type: field.type,
			required: field.required ?? false,
			unique: field.unique ?? false,
			defaultValue: field.defaultValue === void 0 ? null : JSON.stringify(field.defaultValue),
			validation: field.validation ? JSON.stringify(field.validation) : null,
			widget: field.widget ?? null,
			options: field.options ? JSON.stringify(field.options) : null,
			sortOrder,
			searchable: field.searchable ?? false,
			translatable: field.translatable ?? true
		};
	});
	const payload = JSON.stringify(canonicalizeFingerprintValue({
		version: 1,
		collection: {
			slug: input.slug,
			label: input.label,
			labelSingular: input.labelSingular ?? null,
			description: input.description ?? null,
			icon: input.icon ?? null,
			admin: input.admin ?? null,
			supports,
			hasSeo,
			hidden: input.hidden ?? false,
			sortOrder: input.sortOrder ?? null,
			...input.group ? { group: input.group } : {},
			commentsEnabled: input.commentsEnabled ?? false,
			...input.editLocking === false ? { editLocking: false } : {},
			urlPattern: input.urlPattern ?? null,
			routable: input.routable ?? true
		},
		fields: definitions
	}));
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(payload));
	return `media-usage-seed:v1:sha256:${Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("")}`;
}
function canonicalizeFingerprintValue(value) {
	if (value === void 0) return { __emdashUndefined: true };
	if (Array.isArray(value)) return value.map(canonicalizeFingerprintValue);
	if (typeof value !== "object" || value === null) return value;
	const canonical = {};
	for (const [key, entry] of Object.entries(value).toSorted(([a], [b]) => a.localeCompare(b))) canonical[key] = canonicalizeFingerprintValue(entry);
	return canonical;
}
/**
* Media-usage capture fingerprint for an imported collection, so an
* interrupted import resumes only the capture lifecycle it started.
*/
async function importCaptureFingerprint(record, fields) {
	return `media-usage-import:v1:${await canonicalDigest({
		collection: record,
		fields
	})}`;
}
/** Search stays disabled until the import's rebuild stage builds the index. */
function importSearchConfig(config) {
	if (config === void 0) return null;
	if (isRecord(config) && config.enabled === true) return JSON.stringify({
		...config,
		enabled: false
	});
	return JSON.stringify(config);
}
/**
* Error thrown when a schema operation fails
*/
var SchemaError = class extends Error {
	constructor(message, code, details) {
		super(message);
		this.code = code;
		this.details = details;
		this.name = "SchemaError";
	}
};
function collectionBeingDeletedError(slug) {
	return new SchemaError(`Collection "${slug}" is being deleted. Try again shortly.`, "COLLECTION_EXISTS");
}
/**
* Schema Registry
*
* Manages collection and field definitions stored in D1.
* Handles runtime DDL operations (CREATE TABLE, ALTER TABLE).
*/
var SchemaRegistry = class {
	constructor(db) {
		this.db = db;
	}
	/**
	* Notify the dev typegen hook that the schema has changed.
	*/
	notifyTypegen() {
		refreshDevTypes();
	}
	/** A deleted collection's slug stays taken until its media usage cleanup finalizes. */
	async finishPendingDeletion(slug) {
		const deletion = await finishMediaUsageCollectionDeletion(this.db, slug);
		if (deletion.state === "failed") throw new SchemaError(`Deleting the previous collection "${slug}" failed. Retry it by sending {"collectionId":"${deletion.collectionId}"} to POST /_emdash/api/admin/media-usage/collection-deletions/retry, then create the collection again.`, "COLLECTION_EXISTS", { deletedCollectionId: deletion.collectionId });
		if (deletion.state === "pending") throw collectionBeingDeletedError(slug);
	}
	/**
	* List all collections
	*/
	async listCollections() {
		return (await this.db.selectFrom("_emdash_collections").selectAll().orderBy(collectionOrder, "asc").orderBy("slug", "asc").execute()).map(this.mapCollectionRow);
	}
	/**
	* Get a collection by slug
	*/
	async getCollection(slug) {
		const row = await this.db.selectFrom("_emdash_collections").where("slug", "=", slug).selectAll().executeTakeFirst();
		return row ? this.mapCollectionRow(row) : null;
	}
	/**
	* Get a collection with all its fields
	*/
	async getCollectionWithFields(slug) {
		const collection = await this.getCollection(slug);
		if (!collection) return null;
		const fields = await this.listFields(collection.id);
		return {
			...collection,
			fields
		};
	}
	/**
	* List every collection together with its fields in O(1) query shapes
	* — one for collections, then one batched query for the fields of every
	* returned collection — instead of the N+1 pattern of `listCollections`
	* + per-collection `listFields`. The fields query is chunked at
	* `SQL_BATCH_SIZE` to stay under D1's bound-parameter limit, so on
	* sites with more than `SQL_BATCH_SIZE` collections the field fetch
	* becomes `ceil(collectionCount / SQL_BATCH_SIZE)` queries — still
	* a constant factor, not N+1. Typical sites have well under
	* `SQL_BATCH_SIZE` collections, so this is two queries in practice.
	*
	* Used by the manifest build, which previously paid N+1 round-trips on
	* every admin request. Each round-trip costs ~80–150ms against the D1
	* primary on a busy link, so a 10-collection site spent ~1 s rebuilding
	* a manifest that is now built fresh per admin request (no cache).
	*/
	async listCollectionsWithFields() {
		const collectionRows = await this.db.selectFrom("_emdash_collections").selectAll().orderBy(collectionOrder, "asc").orderBy("slug", "asc").execute();
		if (collectionRows.length === 0) return [];
		const fieldsByCollection = /* @__PURE__ */ new Map();
		for (const idChunk of chunks(collectionRows.map((c) => c.id), 50)) {
			const fieldRows = await this.db.selectFrom("_emdash_fields").where("collection_id", "in", idChunk).selectAll().orderBy("collection_id", "asc").orderBy("sort_order", "asc").orderBy("created_at", "asc").execute();
			for (const row of fieldRows) {
				const list = fieldsByCollection.get(row.collection_id) ?? [];
				list.push(this.mapFieldRow(row));
				fieldsByCollection.set(row.collection_id, list);
			}
		}
		return collectionRows.map((c) => ({
			...this.mapCollectionRow(c),
			fields: fieldsByCollection.get(c.id) ?? []
		}));
	}
	/**
	* Validate `titleField`/`dateField` against the collection's fields:
	* `titleField` must be a text-like field; `dateField` must be a `datetime`
	* field or a system timestamp (`publishedAt`, `createdAt`, or `updatedAt`).
	* Only truthy values are checked (undefined = unchanged, null/"" = cleared).
	*/
	async validateTitleDateFields(collectionId, collectionSlug, input, db = this.db) {
		const customDateField = input.dateField && !SYSTEM_DATE_FIELDS.has(input.dateField) ? input.dateField : void 0;
		const slugs = [input.titleField, customDateField].filter((slug) => !!slug);
		if (slugs.length === 0) return;
		const rows = await db.selectFrom("_emdash_fields").where("collection_id", "=", collectionId).where("slug", "in", slugs).select(["slug", "type"]).execute();
		const typeBySlug = new Map(rows.map((row) => [row.slug, row.type]));
		if (input.titleField) {
			const type = typeBySlug.get(input.titleField);
			if (type === void 0) throw new SchemaError(`titleField "${input.titleField}" is not a field on "${collectionSlug}"`, "INVALID_TITLE_FIELD");
			if (!TITLE_FIELD_TYPES.has(type)) throw new SchemaError(`titleField "${input.titleField}" must be a text field (got "${type}")`, "INVALID_TITLE_FIELD");
		}
		if (input.dateField && !SYSTEM_DATE_FIELDS.has(input.dateField)) {
			const type = typeBySlug.get(input.dateField);
			if (type === void 0) throw new SchemaError(`dateField "${input.dateField}" is not a field on "${collectionSlug}"`, "INVALID_DATE_FIELD");
			if (type !== "datetime") throw new SchemaError(`dateField "${input.dateField}" must be a datetime field (got "${type}")`, "INVALID_DATE_FIELD");
		}
	}
	/**
	* Create a new collection
	*/
	async createCollection(input) {
		this.validateSlug(input.slug, "collection");
		this.validateUrlPattern(input.urlPattern);
		if (RESERVED_COLLECTION_SLUGS.includes(input.slug)) throw new SchemaError(`Collection slug "${input.slug}" is reserved`, "RESERVED_SLUG");
		await this.finishPendingDeletion(input.slug);
		const existing = await this.getCollection(input.slug);
		if (await isMediaUsageCollectionSlugDeleting(this.db, input.slug)) throw collectionBeingDeletedError(input.slug);
		if (existing && !await canResumeMediaUsageCollectionCapture(this.db, {
			collectionId: existing.id,
			collectionSlug: existing.slug
		})) throw new SchemaError(`Collection "${input.slug}" already exists`, "COLLECTION_EXISTS");
		const proposedId = existing?.id ?? ulid();
		const tableName = this.getTableName(input.slug);
		if (!existing && await tableExists(this.db, tableName) && !await findResumableMediaUsageCollectionCaptureId(this.db, { collectionSlug: input.slug })) throw new SchemaError(`Collection table "${tableName}" exists but is not registered`, "COLLECTION_TABLE_ORPHANED");
		const supports = input.supports ?? ["drafts", "revisions"];
		const hasSeo = input.hasSeo ?? supports.includes("seo") ?? false;
		await withTransaction(this.db, async (trx) => {
			const capture = await prepareMediaUsageCollectionCapture(trx, {
				collectionId: proposedId,
				collectionSlug: input.slug,
				registeredCollectionId: existing?.id
			});
			const values = {
				id: capture.collectionId,
				slug: input.slug,
				label: input.label,
				label_singular: input.labelSingular ?? null,
				description: input.description ?? null,
				icon: input.icon ?? null,
				admin_config: input.admin ? JSON.stringify(input.admin) : null,
				supports: JSON.stringify(supports),
				source: input.source ?? "manual",
				has_seo: hasSeo ? 1 : 0,
				routable: input.routable === false ? 0 : 1,
				hidden: input.hidden ? 1 : 0,
				sort_order: input.sortOrder ?? null,
				nav_group: input.group?.trim() || null,
				comments_enabled: input.commentsEnabled ? 1 : 0,
				edit_locking: input.editLocking === false ? 0 : 1,
				url_pattern: input.urlPattern ?? null
			};
			if (capture.captureRequired) {
				await this.createContentTable(input.slug, trx, [], { ifNotExists: capture.resuming });
				await installPreparedMediaUsageCollectionCapture(trx, {
					collectionId: capture.collectionId,
					collectionSlug: input.slug
				});
				await markMediaUsageCollectionCaptureReady(trx, {
					collectionId: capture.collectionId,
					collectionSlug: input.slug
				});
				if (!capture.registrationExists) await trx.insertInto("_emdash_collections").values(values).execute();
				await finalizeMediaUsageCollectionCapture(trx, {
					collectionId: capture.collectionId,
					collectionSlug: input.slug
				});
				return;
			}
			await trx.insertInto("_emdash_collections").values(values).execute();
			await this.createContentTable(input.slug, trx);
		});
		const collection = await this.getCollection(input.slug);
		if (!collection) throw new SchemaError("Failed to create collection", "CREATE_FAILED");
		resetRegisteredCollectionsCache();
		this.notifyTypegen();
		return collection;
	}
	/**
	* Create a seed-owned collection and all of its fields in bulk.
	*
	* Fresh seeds can define dozens of fields. Creating them through
	* `createField` performs multiple reads, one ALTER TABLE, and one media
	* usage invalidation per field, which can exhaust D1's per-request query
	* budget. This path validates the full schema before mutating it, creates
	* the complete content table in one statement, and inserts field metadata
	* in parameter-safe batches.
	*/
	async createSeedCollection(input, fields) {
		this.validateSlug(input.slug, "collection");
		this.validateUrlPattern(input.urlPattern);
		if (RESERVED_COLLECTION_SLUGS.includes(input.slug)) throw new SchemaError(`Collection slug "${input.slug}" is reserved`, "RESERVED_SLUG");
		const fieldSlugs = /* @__PURE__ */ new Set();
		const normalizedFields = [];
		for (const field of fields) {
			this.validateSlug(field.slug, "field");
			assertIndexableField(field, field.indexed, field.slug);
			if (RESERVED_FIELD_SLUGS.includes(field.slug)) throw new SchemaError(`Field slug "${field.slug}" is reserved`, "RESERVED_SLUG");
			if (fieldSlugs.has(field.slug)) throw new SchemaError(`Field "${field.slug}" already exists in collection "${input.slug}"`, "FIELD_EXISTS");
			fieldSlugs.add(field.slug);
			normalizedFields.push(field.type === "blocks" ? {
				...field,
				validation: await this.normalizeBlocksFieldValidation(input.slug, field, void 0, this.db, false)
			} : { ...field });
		}
		const supports = input.supports ?? ["drafts", "revisions"];
		const hasSeo = input.hasSeo ?? supports.includes("seo") ?? false;
		const creationFingerprint = await buildSeedCollectionCaptureFingerprint(input, normalizedFields);
		await this.finishPendingDeletion(input.slug);
		const existing = await this.getCollection(input.slug);
		if (await isMediaUsageCollectionSlugDeleting(this.db, input.slug)) throw collectionBeingDeletedError(input.slug);
		if (existing && !await canResumeMediaUsageCollectionCapture(this.db, {
			collectionId: existing.id,
			collectionSlug: existing.slug,
			creationFingerprint
		})) throw new SchemaError(`Collection "${input.slug}" already exists`, "COLLECTION_EXISTS");
		const proposedCollectionId = existing?.id ?? ulid();
		let maxSortOrder = -1;
		const fieldRows = normalizedFields.map((field) => {
			const sortOrder = field.sortOrder ?? maxSortOrder + 1;
			maxSortOrder = Math.max(maxSortOrder, sortOrder);
			return {
				id: ulid(),
				collection_id: proposedCollectionId,
				slug: field.slug,
				label: field.label,
				type: field.type,
				column_type: FIELD_TYPE_TO_COLUMN[field.type],
				required: field.required ? 1 : 0,
				unique: field.unique ? 1 : 0,
				default_value: field.defaultValue !== void 0 ? JSON.stringify(field.defaultValue) : null,
				validation: field.validation ? JSON.stringify(field.validation) : null,
				widget: field.widget ?? null,
				options: field.options ? JSON.stringify(field.options) : null,
				sort_order: sortOrder,
				searchable: field.searchable ? 1 : 0,
				indexed: field.indexed ? 1 : 0,
				translatable: field.translatable === false ? 0 : 1
			};
		});
		let schemaMutated = false;
		try {
			await withTransaction(this.db, async (trx) => {
				const capture = await prepareMediaUsageCollectionCapture(trx, {
					collectionId: proposedCollectionId,
					collectionSlug: input.slug,
					creationFingerprint,
					registeredCollectionId: existing?.id
				});
				const collectionValues = {
					id: capture.collectionId,
					slug: input.slug,
					label: input.label,
					label_singular: input.labelSingular ?? null,
					description: input.description ?? null,
					icon: input.icon ?? null,
					admin_config: input.admin ? JSON.stringify(input.admin) : null,
					supports: JSON.stringify(supports),
					source: "seed",
					has_seo: hasSeo ? 1 : 0,
					routable: input.routable === false ? 0 : 1,
					hidden: input.hidden ? 1 : 0,
					sort_order: input.sortOrder ?? null,
					nav_group: input.group?.trim() || null,
					comments_enabled: input.commentsEnabled ? 1 : 0,
					edit_locking: input.editLocking === false ? 0 : 1,
					url_pattern: input.urlPattern ?? null
				};
				const rows = fieldRows.map((row) => ({
					...row,
					collection_id: capture.collectionId
				}));
				if (capture.captureRequired) {
					await this.createContentTable(input.slug, trx, normalizedFields, { ifNotExists: capture.resuming });
					await installPreparedMediaUsageCollectionCapture(trx, {
						collectionId: capture.collectionId,
						collectionSlug: input.slug
					});
					await markMediaUsageCollectionCaptureReady(trx, {
						collectionId: capture.collectionId,
						collectionSlug: input.slug
					});
					if (!capture.registrationExists) {
						await trx.insertInto("_emdash_collections").values(collectionValues).execute();
						schemaMutated = true;
					}
				} else {
					await trx.insertInto("_emdash_collections").values(collectionValues).execute();
					schemaMutated = true;
					await this.createContentTable(input.slug, trx, normalizedFields);
				}
				for (const fieldBatch of chunks(rows, SEED_FIELD_INSERT_BATCH_SIZE)) {
					let insert = trx.insertInto("_emdash_fields").values(fieldBatch);
					if (capture.resuming) insert = insert.onConflict((conflict) => conflict.columns(["collection_id", "slug"]).doNothing());
					await insert.execute();
				}
				let indexedRows = rows;
				if (capture.resuming) indexedRows = await this.assertSeedFieldDefinitions(capture.collectionId, normalizedFields, trx);
				for (const field of indexedRows) if (field.indexed === 1) await this.createFieldIndex(input.slug, field.id, field.slug, trx);
				if (capture.captureRequired) await finalizeMediaUsageCollectionCapture(trx, {
					collectionId: capture.collectionId,
					collectionSlug: input.slug
				});
			});
			await markContentMediaUsageCollectionStaleSafely(this.db, input.slug, "CONTENT_USAGE_STALE");
		} catch (error) {
			if (schemaMutated) await markContentMediaUsageCollectionStaleSafely(this.db, input.slug, "CONTENT_USAGE_STALE");
			throw error;
		} finally {
			if (schemaMutated) resetRegisteredCollectionsCache();
		}
		this.notifyTypegen();
	}
	/**
	* Write a site-package collection and its fields with their exact ids and
	* every column (see `CollectionImporter` in `transfer/schema-importer.ts`).
	*
	* Every statement is idempotent and none runs in a transaction, so a call
	* interrupted after any statement (D1 has no transactions) can be repeated
	* until it completes. Rows are inserted with `ON CONFLICT DO NOTHING` and
	* then read back; a stored row that differs from the record throws
	* `IMPORT_MISMATCH`.
	*/
	async importCollection(record, fieldRecords, _options) {
		this.validateSlug(record.slug, "collection");
		if (RESERVED_COLLECTION_SLUGS.includes(record.slug)) throw new SchemaError(`Collection slug "${record.slug}" is reserved`, "RESERVED_SLUG");
		const fields = this.importFieldInputs(record, fieldRecords);
		const conflicting = await this.db.selectFrom("_emdash_collections").select(["id", "slug"]).where((eb) => eb.or([eb("id", "=", record.id), eb("slug", "=", record.slug)])).execute();
		if (conflicting.some((row) => row.id !== record.id || row.slug !== record.slug)) throw new SchemaError(`Collection "${record.slug}" already exists`, "COLLECTION_EXISTS");
		const registered = conflicting.length > 0;
		if (await isMediaUsageCollectionSlugDeleting(this.db, record.slug)) throw new SchemaError(`Collection "${record.slug}" is being deleted`, "COLLECTION_EXISTS");
		const identity = {
			collectionId: record.id,
			collectionSlug: record.slug
		};
		const lifecycle = await this.db.selectFrom("_emdash_media_usage_index_status").select(["collection_id", "capture_state"]).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", record.slug).executeTakeFirst();
		const captureFinalized = lifecycle?.collection_id === record.id && lifecycle.capture_state === "active";
		let captureRequired = captureFinalized;
		if (!captureFinalized) captureRequired = (await prepareMediaUsageCollectionCapture(this.db, {
			...identity,
			creationFingerprint: await importCaptureFingerprint(record, fieldRecords),
			registeredCollectionId: registered ? record.id : void 0
		})).captureRequired;
		await this.createContentTable(record.slug, this.db, fields, { ifNotExists: true });
		if (captureRequired && !captureFinalized) {
			await installPreparedMediaUsageCollectionCapture(this.db, identity);
			await markMediaUsageCollectionCaptureReady(this.db, identity);
		}
		const collectionSpec = getPortableTableSpec("_emdash_collections");
		const fieldSpec = getPortableTableSpec("_emdash_fields");
		if (!collectionSpec || !fieldSpec) throw new SchemaError("Missing transfer column registry", "IMPORT_MISMATCH");
		const collectionRow = {
			...encodeRecord(this.db, collectionSpec.columns, record, {
				kind: "collection",
				id: record.id
			}),
			search_config: importSearchConfig(record.searchConfig)
		};
		const insertedCollection = {
			...collectionRow,
			title_field: null,
			date_field: null
		};
		const collectionCreated = await insertRows(this.db, "_emdash_collections", Object.keys(insertedCollection), [insertedCollection]) > 0;
		const fieldRows = fieldRecords.map((field) => encodeRecord(this.db, fieldSpec.columns, field, {
			kind: "field",
			id: field.id
		}));
		const fieldsCreated = await insertRows(this.db, "_emdash_fields", Object.keys(recordCodecs(fieldSpec.columns)), fieldRows);
		const float4 = isPostgres(this.db);
		const storedFields = await this.db.selectFrom("_emdash_fields").selectAll().where("collection_id", "=", record.id).execute();
		const fieldCodecs = recordCodecs(fieldSpec.columns);
		const storedById = new Map(storedFields.map((row) => [row.id, row]));
		if (storedFields.length !== fieldRows.length) throw new SchemaError(`Imported fields of "${record.slug}" do not match`, "IMPORT_MISMATCH");
		fieldRecords.forEach((field, index) => {
			const row = fieldRows[index];
			const stored = storedById.get(field.id);
			if (!row || !stored || firstDifference(this.db, fieldCodecs, row, stored, { float4 }) !== null) throw new SchemaError(`Imported field "${field.slug}" does not match`, "IMPORT_MISMATCH", { fieldId: field.id });
		});
		for (const field of fieldRecords) if (field.indexed) await this.createFieldIndex(record.slug, field.id, field.slug);
		if (captureRequired && !captureFinalized) await finalizeMediaUsageCollectionCapture(this.db, identity);
		await this.db.updateTable("_emdash_collections").set({
			title_field: record.titleField ?? null,
			date_field: record.dateField ?? null
		}).where("id", "=", record.id).execute();
		const storedCollection = await this.db.selectFrom("_emdash_collections").selectAll().where("id", "=", record.id).executeTakeFirst();
		const expectedCollection = {
			...collectionRow,
			title_field: record.titleField ?? null,
			date_field: record.dateField ?? null
		};
		if (!storedCollection || firstDifference(this.db, recordCodecs(collectionSpec.columns), expectedCollection, storedCollection, { float4 }) !== null) throw new SchemaError(`Imported collection "${record.slug}" does not match`, "IMPORT_MISMATCH");
		resetRegisteredCollectionsCache();
		this.notifyTypegen();
		return {
			collectionCreated,
			fieldsCreated
		};
	}
	importFieldInputs(record, fieldRecords) {
		const slugs = /* @__PURE__ */ new Set();
		return fieldRecords.map((field) => {
			if (field.collectionId !== record.id) throw new SchemaError(`Field "${field.slug}" does not belong to "${record.slug}"`, "IMPORT_MISMATCH");
			this.validateSlug(field.slug, "field");
			if (RESERVED_FIELD_SLUGS.includes(field.slug)) throw new SchemaError(`Field slug "${field.slug}" is reserved`, "RESERVED_SLUG");
			if (slugs.has(field.slug)) throw new SchemaError(`Field "${field.slug}" already exists in collection "${record.slug}"`, "FIELD_EXISTS");
			slugs.add(field.slug);
			if (!isFieldType(field.type) || FIELD_TYPE_TO_COLUMN[field.type] !== field.columnType) throw new SchemaError(`Field "${field.slug}" has an unsupported type or column type`, "INVALID_FIELD_TYPE");
			const validation = importFieldValidation(field.validation);
			assertIndexableField({
				type: field.type,
				validation
			}, field.indexed, field.slug);
			if (field.indexed) this.getFieldIndexName(field.id);
			return {
				slug: field.slug,
				label: field.label,
				type: field.type,
				required: field.required,
				defaultValue: field.defaultValue,
				validation
			};
		});
	}
	async assertSeedFieldDefinitions(collectionId, fields, db) {
		const stored = await db.selectFrom("_emdash_fields").selectAll().where("collection_id", "=", collectionId).execute();
		if (stored.length !== fields.length) throw new SchemaError("Interrupted seed collection fields do not match", "CREATE_FAILED");
		let maxSortOrder = -1;
		for (const field of fields) {
			const sortOrder = field.sortOrder ?? maxSortOrder + 1;
			maxSortOrder = Math.max(maxSortOrder, sortOrder);
			const row = stored.find((candidate) => candidate.slug === field.slug);
			if (!row || row.label !== field.label || row.type !== field.type || row.column_type !== FIELD_TYPE_TO_COLUMN[field.type] || row.required !== (field.required ? 1 : 0) || row.unique !== (field.unique ? 1 : 0) || row.default_value !== (field.defaultValue !== void 0 ? JSON.stringify(field.defaultValue) : null) || row.validation !== (field.validation ? JSON.stringify(field.validation) : null) || row.widget !== (field.widget ?? null) || row.options !== (field.options ? JSON.stringify(field.options) : null) || row.sort_order !== sortOrder || row.searchable !== (field.searchable ? 1 : 0) || row.indexed !== (field.indexed ? 1 : 0) || row.translatable !== (field.translatable === false ? 0 : 1)) throw new SchemaError("Interrupted seed collection fields do not match", "CREATE_FAILED");
		}
		return stored;
	}
	/**
	* Update a collection
	*/
	async updateCollection(slug, input) {
		let titleFieldChanged = false;
		const updated = await withTransaction(this.db, async (trx) => {
			const existingRow = await trx.selectFrom("_emdash_collections").where("slug", "=", slug).selectAll().executeTakeFirst();
			if (!existingRow) throw new SchemaError(`Collection "${slug}" not found`, "COLLECTION_NOT_FOUND");
			if (input.urlPattern !== existingRow.url_pattern) this.validateUrlPattern(input.urlPattern);
			const existing = this.mapCollectionRow(existingRow);
			await this.validateTitleDateFields(existing.id, slug, {
				titleField: input.titleField,
				dateField: input.dateField
			}, trx);
			const updates = {};
			if (input.label !== void 0) updates.label = input.label;
			if (input.labelSingular !== void 0) updates.label_singular = input.labelSingular;
			if (input.description !== void 0) updates.description = input.description;
			if (input.icon !== void 0) updates.icon = input.icon || null;
			if (input.admin !== void 0) updates.admin_config = JSON.stringify(input.admin);
			if (input.supports !== void 0) updates.supports = JSON.stringify(input.supports);
			if (input.urlPattern !== void 0) updates.url_pattern = input.urlPattern;
			if (input.routable !== void 0) updates.routable = input.routable ? 1 : 0;
			if (input.hasSeo !== void 0) updates.has_seo = input.hasSeo ? 1 : 0;
			else if (input.supports !== void 0) updates.has_seo = input.supports.includes("seo") ? 1 : 0;
			if (input.hidden !== void 0) updates.hidden = input.hidden ? 1 : 0;
			if (input.sortOrder !== void 0) updates.sort_order = input.sortOrder;
			if (input.group !== void 0) updates.nav_group = input.group?.trim() || null;
			if (input.titleField !== void 0) updates.title_field = input.titleField || null;
			if (input.dateField !== void 0) updates.date_field = input.dateField || null;
			if (input.commentsEnabled !== void 0) updates.comments_enabled = input.commentsEnabled ? 1 : 0;
			if (input.commentsModeration !== void 0) updates.comments_moderation = input.commentsModeration;
			if (input.commentsClosedAfterDays !== void 0) updates.comments_closed_after_days = input.commentsClosedAfterDays;
			if (input.commentsAutoApproveUsers !== void 0) updates.comments_auto_approve_users = input.commentsAutoApproveUsers ? 1 : 0;
			if (input.editLocking !== void 0) updates.edit_locking = input.editLocking ? 1 : 0;
			updates.updated_at = (/* @__PURE__ */ new Date()).toISOString();
			await trx.updateTable("_emdash_collections").set(updates).where("id", "=", existing.id).execute();
			const row = await trx.selectFrom("_emdash_collections").where("slug", "=", slug).selectAll().executeTakeFirst();
			if (!row) throw new SchemaError("Failed to update collection", "UPDATE_FAILED");
			titleFieldChanged = row.title_field !== existingRow.title_field;
			if (input.supports !== void 0) {
				if (existing.supports.includes("search") !== parseSupports(row.supports).includes("search")) await this.syncSearchState(slug, trx);
			}
			return this.mapCollectionRow(row);
		});
		if (titleFieldChanged) invalidateCollectionCache(slug);
		this.notifyTypegen();
		return updated;
	}
	/**
	* The content guard {@link deleteCollection} refuses on, on its own.
	*
	* A caller that has to cascade before deleting — relations, whose edges point
	* at rows the drop is about to take — needs to know the delete is acceptable
	* before it changes anything, since the cascade cannot be rolled back on D1.
	*/
	async assertCollectionDeletable(slug, options) {
		if (options?.force) return;
		if (await this.getCollection(slug) && await this.collectionHasContent(slug)) throw new SchemaError(`Collection "${slug}" has content. Use force: true to delete.`, "COLLECTION_HAS_CONTENT");
	}
	/**
	* Delete a collection
	*/
	async deleteCollection(slug, options) {
		await this.assertCollectionDeletable(slug, options);
		const existing = await this.getCollection(slug);
		const activated = await deleteActivatedMediaUsageCollection(this.db, {
			collectionId: existing?.id,
			collectionSlug: slug,
			forceDelete: options?.force === true
		});
		if (activated === "has_content") throw new SchemaError(`Collection "${slug}" has content. Use force: true to delete.`, "COLLECTION_HAS_CONTENT");
		if (activated === "in_progress") throw new SchemaError(`Collection "${slug}" deletion is already in progress`, "CONFLICT");
		if (activated === "deleted") return;
		if (!existing) throw new SchemaError(`Collection "${slug}" not found`, "COLLECTION_NOT_FOUND");
		let contentTableDropped = false;
		try {
			await withTransaction(this.db, async (trx) => {
				await new FTSManager(trx).dropFtsTable(slug);
				const tableName = this.getTableName(slug);
				await sql`DROP TABLE IF EXISTS ${sql.ref(tableName)}`.execute(trx);
				contentTableDropped = true;
				await deleteSharedCollectionRecords(trx, slug);
				await trx.deleteFrom("_emdash_collections").where("id", "=", existing.id).execute();
			});
			await deleteContentMediaUsageCollection(this.db, slug);
		} catch (error) {
			if (contentTableDropped && !await tableExists(this.db, this.getTableName(slug))) await deleteContentMediaUsageCollection(this.db, slug);
			throw error;
		} finally {
			if (contentTableDropped) resetRegisteredCollectionsCache();
		}
		this.notifyTypegen();
	}
	/**
	* List fields for a collection
	*/
	async listFields(collectionId) {
		return (await this.db.selectFrom("_emdash_fields").where("collection_id", "=", collectionId).selectAll().orderBy("sort_order", "asc").orderBy("created_at", "asc").execute()).map(this.mapFieldRow);
	}
	/**
	* Get a field by slug within a collection
	*/
	async getField(collectionSlug, fieldSlug) {
		const collection = await this.getCollection(collectionSlug);
		if (!collection) return null;
		const row = await this.db.selectFrom("_emdash_fields").where("collection_id", "=", collection.id).where("slug", "=", fieldSlug).selectAll().executeTakeFirst();
		return row ? this.mapFieldRow(row) : null;
	}
	/**
	* Create a new field
	*/
	async createField(collectionSlug, input) {
		const collection = await this.getCollection(collectionSlug);
		if (!collection) throw new SchemaError(`Collection "${collectionSlug}" not found`, "COLLECTION_NOT_FOUND");
		this.validateSlug(input.slug, "field");
		if (RESERVED_FIELD_SLUGS.includes(input.slug)) throw new SchemaError(`Field slug "${input.slug}" is reserved`, "RESERVED_SLUG");
		if (await this.getField(collectionSlug, input.slug)) throw new SchemaError(`Field "${input.slug}" already exists in collection "${collectionSlug}"`, "FIELD_EXISTS");
		const id = ulid();
		const validation = input.type === "blocks" ? await this.normalizeBlocksFieldValidation(collectionSlug, input, void 0, this.db) : input.validation;
		const columnType = FIELD_TYPE_TO_COLUMN[input.type];
		assertIndexableField(input, input.indexed, input.slug);
		const maxSort = await this.db.selectFrom("_emdash_fields").where("collection_id", "=", collection.id).select((eb) => eb.fn.max("sort_order").as("max")).executeTakeFirst();
		const sortOrder = input.sortOrder ?? (maxSort?.max ?? -1) + 1;
		const activeCoverageInvalidated = await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
		let schemaMutated = false;
		let fieldStorageReady = false;
		try {
			const created = await withTransaction(this.db, async (trx) => {
				await trx.insertInto("_emdash_fields").values({
					id,
					collection_id: collection.id,
					slug: input.slug,
					label: input.label,
					type: input.type,
					column_type: columnType,
					required: input.required ? 1 : 0,
					unique: input.unique ? 1 : 0,
					default_value: input.defaultValue !== void 0 ? JSON.stringify(input.defaultValue) : null,
					validation: validation ? JSON.stringify(validation) : null,
					widget: input.widget ?? null,
					options: input.options ? JSON.stringify(input.options) : null,
					sort_order: sortOrder,
					searchable: input.searchable ? 1 : 0,
					indexed: input.indexed ? 1 : 0,
					translatable: input.translatable === false ? 0 : 1
				}).execute();
				schemaMutated = true;
				if (!isStoragelessField(input)) await this.addColumn(collectionSlug, input.slug, input.type, {
					required: input.required,
					defaultValue: input.defaultValue
				}, trx);
				fieldStorageReady = true;
				if (input.indexed) await this.createFieldIndex(collectionSlug, id, input.slug, trx);
				const fieldRow = await trx.selectFrom("_emdash_fields").where("collection_id", "=", collection.id).where("slug", "=", input.slug).selectAll().executeTakeFirst();
				if (!fieldRow) throw new SchemaError("Failed to create field", "CREATE_FAILED");
				const field = this.mapFieldRow(fieldRow);
				if (input.searchable) await this.syncSearchState(collectionSlug, trx);
				return field;
			});
			if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
			else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			this.notifyTypegen();
			return created;
		} catch (error) {
			if (schemaMutated) {
				if (!fieldStorageReady) await this.db.deleteFrom("_emdash_fields").where("id", "=", id).execute();
				if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
				else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			}
			throw error;
		}
	}
	/**
	* Update a field
	*/
	async updateField(collectionSlug, fieldSlug, input) {
		let activeCoverageInvalidated = false;
		let schemaMutated = false;
		try {
			const updatedField = await withTransaction(this.db, async (trx) => {
				const collectionRow = await trx.selectFrom("_emdash_collections").where("slug", "=", collectionSlug).select([
					"id",
					"title_field",
					"date_field"
				]).executeTakeFirst();
				const fieldRow = collectionRow ? await trx.selectFrom("_emdash_fields").where("collection_id", "=", collectionRow.id).where("slug", "=", fieldSlug).selectAll().executeTakeFirst() : void 0;
				if (!fieldRow) throw new SchemaError(`Field "${fieldSlug}" not found in collection "${collectionSlug}"`, "FIELD_NOT_FOUND");
				const field = this.mapFieldRow(fieldRow);
				if (field.unsupportedType) throw new SchemaError(`Field "${fieldSlug}" in collection "${collectionSlug}" uses unsupported field type "${field.unsupportedType.type}" at "${field.unsupportedType.path}"`, "UNSUPPORTED_FIELD_TYPE");
				const updates = {};
				let nextType = field.type;
				const nextValidation = field.type === "blocks" ? await this.normalizeBlocksFieldValidation(collectionSlug, {
					...input,
					slug: field.slug,
					label: input.label ?? field.label,
					type: field.type
				}, field, trx) : input.validation !== void 0 ? input.validation : field.validation;
				if (input.type !== void 0 && input.type !== field.type) {
					if (isStoragelessField(field) !== isStoragelessField({
						type: input.type,
						validation: nextValidation
					})) throw new SchemaError(`Cannot change field "${fieldSlug}" in collection "${collectionSlug}" between storage-less and column-backed types ("${field.type}" -> "${input.type}").`, "FIELD_TYPE_COLUMN_CHANGE");
					const newColumnType = FIELD_TYPE_TO_COLUMN[input.type];
					if (newColumnType !== field.columnType) throw new SchemaError(`Cannot change field "${fieldSlug}" in collection "${collectionSlug}" from type "${field.type}" to "${input.type}": the underlying column type would change from ${field.columnType} to ${newColumnType}, which requires a manual content migration.`, "FIELD_TYPE_COLUMN_CHANGE");
					if (!TEXT_ALIAS_FIELD_TYPES.has(field.type) || !TEXT_ALIAS_FIELD_TYPES.has(input.type)) throw new SchemaError(`Cannot change field "${fieldSlug}" in collection "${collectionSlug}" from type "${field.type}" to "${input.type}" without a manual content migration.`, "FIELD_TYPE_CHANGE_REQUIRES_MIGRATION");
					if (collectionRow?.title_field === fieldSlug && !TITLE_FIELD_TYPES.has(input.type)) throw new SchemaError(`titleField "${fieldSlug}" must stay a text field, not "${input.type}"`, "INVALID_TITLE_FIELD");
					if (collectionRow?.date_field === fieldSlug && input.type !== "datetime") throw new SchemaError(`dateField "${fieldSlug}" must stay a datetime field, not "${input.type}"`, "INVALID_DATE_FIELD");
					nextType = input.type;
					updates.type = input.type;
					updates.column_type = newColumnType;
				}
				if (input.required !== void 0 && input.required !== field.required) throw new SchemaError(`Changing required for field "${fieldSlug}" requires a manual content migration.`, "FIELD_UPDATE_REQUIRES_MIGRATION");
				if (input.unique !== void 0 && input.unique !== field.unique) throw new SchemaError(`Changing unique for field "${fieldSlug}" requires a manual content migration.`, "FIELD_UPDATE_REQUIRES_MIGRATION");
				if (input.translatable === false && field.translatable) throw new SchemaError(`Changing field "${fieldSlug}" to non-translatable requires a manual content migration.`, "FIELD_UPDATE_REQUIRES_MIGRATION");
				if (input.label !== void 0) updates.label = input.label;
				if (input.required !== void 0) updates.required = input.required ? 1 : 0;
				if (input.unique !== void 0) updates.unique = input.unique ? 1 : 0;
				if (input.searchable !== void 0) updates.searchable = input.searchable ? 1 : 0;
				const indexedChanged = input.indexed !== void 0 && input.indexed !== field.indexed;
				if (indexedChanged) updates.indexed = input.indexed ? 1 : 0;
				if (input.translatable !== void 0) updates.translatable = input.translatable ? 1 : 0;
				if (input.defaultValue !== void 0) updates.default_value = JSON.stringify(input.defaultValue);
				if (input.validation !== void 0 || field.type === "blocks") updates.validation = nextValidation ? JSON.stringify(nextValidation) : null;
				if (input.widget !== void 0) updates.widget = input.widget;
				if (input.options !== void 0) updates.options = JSON.stringify(input.options);
				if (input.sortOrder !== void 0) updates.sort_order = input.sortOrder;
				assertIndexableField({
					type: nextType,
					validation: nextValidation
				}, input.indexed ?? field.indexed, fieldSlug);
				if (Object.keys(updates).length === 0) return field;
				activeCoverageInvalidated = await invalidateContentMediaUsageSchemaChange(trx, collectionSlug);
				if (Object.keys(updates).length > 0) {
					await trx.updateTable("_emdash_fields").set(updates).where("id", "=", field.id).execute();
					schemaMutated = true;
				}
				if (indexedChanged) {
					if (input.indexed) await this.createFieldIndex(collectionSlug, field.id, fieldSlug, trx);
					else await this.dropFieldIndex(field.id, trx);
					schemaMutated = true;
				}
				const updatedRow = await trx.selectFrom("_emdash_fields").where("collection_id", "=", field.collectionId).where("slug", "=", fieldSlug).selectAll().executeTakeFirst();
				if (!updatedRow) throw new SchemaError("Failed to update field", "UPDATE_FAILED");
				const updated = this.mapFieldRow(updatedRow);
				if (schemaMutated && input.searchable !== void 0 && input.searchable !== field.searchable) await this.syncSearchState(collectionSlug, trx);
				return updated;
			});
			if (schemaMutated) if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
			else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			this.notifyTypegen();
			return updatedField;
		} catch (error) {
			if (schemaMutated) if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
			else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			throw error;
		}
	}
	/**
	* Synchronize an existing FTS index with the collection's current state.
	*
	* Only rebuilds or disables — never first-time enables. First-time FTS
	* enablement is handled by the seed's explicit enableSearch call (which
	* is try-caught) or the admin UI toggle.
	*
	* - FTS active + still has search support and searchable fields → rebuild
	* - FTS active + lost search support or no searchable fields    → disable
	* - FTS not active                                              → no-op
	*
	* Pass `db` when calling from within a transaction so FTS operations
	* participate in the same transaction and are rolled back on failure.
	*/
	async syncSearchState(collectionSlug, db) {
		const conn = db ?? this.db;
		const ftsManager = new FTSManager(conn);
		const row = await conn.selectFrom("_emdash_collections").where("slug", "=", collectionSlug).select("supports").executeTakeFirst();
		if (!row) return;
		const wantsSearch = parseSupports(row.supports).includes("search");
		const searchableFields = await ftsManager.getSearchableFields(collectionSlug);
		const config = await ftsManager.getSearchConfig(collectionSlug);
		const ftsActive = config?.enabled === true;
		if (wantsSearch && searchableFields.length > 0 && ftsActive) await ftsManager.rebuildIndex(collectionSlug, searchableFields, config?.weights, config?.tokenize);
		else if (ftsActive && (!wantsSearch || searchableFields.length === 0)) await ftsManager.disableSearch(collectionSlug);
	}
	/**
	* Delete a field
	*/
	async deleteField(collectionSlug, fieldSlug) {
		const field = await this.getField(collectionSlug, fieldSlug);
		if (!field) throw new SchemaError(`Field "${fieldSlug}" not found in collection "${collectionSlug}"`, "FIELD_NOT_FOUND");
		const activeCoverageInvalidated = await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
		const collection = await this.getCollection(collectionSlug);
		const clearTitle = collection?.titleField === fieldSlug;
		const clearDate = collection?.dateField === fieldSlug;
		let schemaMutated = false;
		try {
			await withTransaction(this.db, async (trx) => {
				await trx.deleteFrom("_emdash_fields").where("id", "=", field.id).execute();
				schemaMutated = true;
				if (clearTitle || clearDate) await trx.updateTable("_emdash_collections").set({
					...clearTitle ? { title_field: null } : {},
					...clearDate ? { date_field: null } : {},
					updated_at: (/* @__PURE__ */ new Date()).toISOString()
				}).where("slug", "=", collectionSlug).execute();
				if (field.searchable) await this.syncSearchState(collectionSlug, trx);
				if (field.indexed) await this.dropFieldIndex(field.id, trx);
				if (await columnExists(trx, this.getTableName(collectionSlug), this.getColumnName(fieldSlug))) await this.dropColumn(collectionSlug, fieldSlug, trx);
			});
			if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
			else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
		} catch (error) {
			if (schemaMutated) if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
			else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			throw error;
		}
		this.notifyTypegen();
	}
	/**
	* Reorder collections in the admin sidebar.
	*
	* `slugs` is the full desired order: every listed collection gets its
	* index as `sort_order`, and any collection left out has its explicit
	* position cleared, dropping it back to the alphabetical tail. Unknown or
	* duplicate slugs throw before anything is written.
	*/
	async reorderCollections(slugs) {
		const known = new Set((await this.listCollections()).map((collection) => collection.slug));
		const unknown = slugs.filter((slug) => !known.has(slug));
		if (unknown.length > 0) throw new SchemaError(`Unknown collection${unknown.length > 1 ? "s" : ""}: ${unknown.join(", ")}`, "COLLECTION_NOT_FOUND", { slugs: unknown });
		const duplicates = slugs.filter((slug, index) => slugs.indexOf(slug) !== index);
		if (duplicates.length > 0) throw new SchemaError(`Duplicate collection${duplicates.length > 1 ? "s" : ""}: ${[...new Set(duplicates)].join(", ")}`, "DUPLICATE_SLUG", { slugs: [...new Set(duplicates)] });
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const ordered = new Set(slugs);
		await withTransaction(this.db, async (trx) => {
			for (const [index, slug] of slugs.entries()) await trx.updateTable("_emdash_collections").set({
				sort_order: index,
				updated_at: now
			}).where("slug", "=", slug).execute();
			const cleared = [...known].filter((slug) => !ordered.has(slug));
			for (const slugChunk of chunks(cleared, 50)) await trx.updateTable("_emdash_collections").set({
				sort_order: null,
				updated_at: now
			}).where("slug", "in", slugChunk).execute();
		});
		this.notifyTypegen();
	}
	/**
	* Reorder fields
	*/
	async reorderFields(collectionSlug, fieldSlugs) {
		const collection = await this.getCollection(collectionSlug);
		if (!collection) throw new SchemaError(`Collection "${collectionSlug}" not found`, "COLLECTION_NOT_FOUND");
		for (let i = 0; i < fieldSlugs.length; i++) await this.db.updateTable("_emdash_fields").set({ sort_order: i }).where("collection_id", "=", collection.id).where("slug", "=", fieldSlugs[i]).execute();
		this.notifyTypegen();
	}
	/**
	* Create a content table for a collection
	*/
	async createContentTable(slug, db, fields = [], options = {}) {
		const conn = db ?? this.db;
		const tableName = this.getTableName(slug);
		let table = conn.schema.createTable(tableName).addColumn("id", "text", (col) => col.primaryKey()).addColumn("slug", "text").addColumn("status", "text", (col) => col.defaultTo("draft")).addColumn("author_id", "text").addColumn("primary_byline_id", "text").addColumn("created_at", "text", (col) => col.defaultTo(currentTimestamp(conn))).addColumn("updated_at", "text", (col) => col.defaultTo(currentTimestamp(conn))).addColumn("published_at", "text").addColumn("scheduled_at", "text").addColumn("deleted_at", "text").addColumn("version", "integer", (col) => col.defaultTo(1)).addColumn("live_revision_id", "text", (col) => col.references("revisions.id")).addColumn("draft_revision_id", "text", (col) => col.references("revisions.id")).addColumn("locale", "text", (col) => col.notNull().defaultTo("en")).addColumn("translation_group", "text");
		if (options.ifNotExists) table = table.ifNotExists();
		for (const field of fields) {
			if (isStoragelessField(field)) continue;
			const columnName = this.getColumnName(field.slug);
			const columnType = COLUMN_TYPE_TO_DATA_TYPE[FIELD_TYPE_TO_COLUMN[field.type]];
			table = table.addColumn(columnName, columnType, (column) => {
				if (field.type === "blocks") return column.notNull().defaultTo("[]");
				if (!field.required) return column;
				const defaultValue = field.defaultValue !== void 0 ? this.formatDefaultValue(field.defaultValue, field.type) : this.getEmptyDefault(field.type);
				return column.notNull().defaultTo(sql.raw(defaultValue));
			});
		}
		await table.addUniqueConstraint(`${tableName}_slug_locale_unique`, ["slug", "locale"]).execute();
		const createIndex = options.ifNotExists ? sql`CREATE INDEX IF NOT EXISTS` : sql`CREATE INDEX`;
		const createUniqueIndex = options.ifNotExists ? sql`CREATE UNIQUE INDEX IF NOT EXISTS` : sql`CREATE UNIQUE INDEX`;
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_slug`)}
			ON ${sql.ref(tableName)} (slug)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_del_sched`)}
			ON ${sql.ref(tableName)} (deleted_at, scheduled_at)
			WHERE scheduled_at IS NOT NULL
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_live_revision`)}
			ON ${sql.ref(tableName)} (live_revision_id)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_draft_revision`)}
			ON ${sql.ref(tableName)} (draft_revision_id)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_author`)}
			ON ${sql.ref(tableName)} (author_id)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_primary_byline`)}
			ON ${sql.ref(tableName)} (primary_byline_id)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_locale`)}
			ON ${sql.ref(tableName)} (locale)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_tg_locale`)}
			ON ${sql.ref(tableName)} (translation_group, locale)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_del_tg_locale`)}
			ON ${sql.ref(tableName)} (deleted_at, translation_group, locale)
		`.execute(conn);
		await sql`
			${createUniqueIndex} ${sql.ref(`uidx_${tableName}_active_tg_locale`)}
			ON ${sql.ref(tableName)} (translation_group, lower(locale))
			WHERE deleted_at IS NULL AND translation_group IS NOT NULL
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_deleted_updated_id`)}
			ON ${sql.ref(tableName)} (deleted_at, updated_at DESC, id DESC)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_deleted_status`)}
			ON ${sql.ref(tableName)} (deleted_at, status)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_deleted_created_id`)}
			ON ${sql.ref(tableName)} (deleted_at, created_at DESC, id DESC)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_deleted_published_id`)}
			ON ${sql.ref(tableName)} (deleted_at, published_at DESC, id DESC)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_loc_upd`)}
			ON ${sql.ref(tableName)} (deleted_at, locale, updated_at DESC, id DESC)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_loc_crt`)}
			ON ${sql.ref(tableName)} (deleted_at, locale, created_at DESC, id DESC)
		`.execute(conn);
	}
	getFieldIndexName(fieldId) {
		if (!FIELD_ID_PATTERN.test(fieldId)) throw new SchemaError(`Invalid field id "${fieldId}"`, "INVALID_FIELD_ID");
		return `idx_cf_${fieldId.toLowerCase()}`;
	}
	getLocaleFieldIndexName(fieldId) {
		return `${this.getFieldIndexName(fieldId)}_loc`;
	}
	async createFieldIndex(collectionSlug, fieldId, fieldSlug, db) {
		const conn = db ?? this.db;
		const tableName = this.getTableName(collectionSlug);
		const columnName = this.getColumnName(fieldSlug);
		const indexName = this.getFieldIndexName(fieldId);
		const localeIndexName = this.getLocaleFieldIndexName(fieldId);
		await sql`
			CREATE INDEX IF NOT EXISTS ${sql.ref(indexName)}
			ON ${sql.ref(tableName)} (
				(${sql.ref(columnName)} IS NOT NULL),
				${sql.ref(columnName)},
				id
			)
			WHERE deleted_at IS NULL
		`.execute(conn);
		await sql`
			CREATE INDEX IF NOT EXISTS ${sql.ref(localeIndexName)}
			ON ${sql.ref(tableName)} (
				locale,
				(${sql.ref(columnName)} IS NOT NULL),
				${sql.ref(columnName)},
				id
			)
			WHERE deleted_at IS NULL
		`.execute(conn);
	}
	async dropFieldIndex(fieldId, db) {
		const conn = db ?? this.db;
		await sql`DROP INDEX IF EXISTS ${sql.ref(this.getFieldIndexName(fieldId))}`.execute(conn);
		await sql`DROP INDEX IF EXISTS ${sql.ref(this.getLocaleFieldIndexName(fieldId))}`.execute(conn);
	}
	/**
	* Add a column to a content table
	*/
	async addColumn(collectionSlug, fieldSlug, fieldType, options, db) {
		const conn = db ?? this.db;
		const tableName = this.getTableName(collectionSlug);
		const columnType = FIELD_TYPE_TO_COLUMN[fieldType];
		const columnName = this.getColumnName(fieldSlug);
		if (fieldType === "blocks") await sql`
				ALTER TABLE ${sql.ref(tableName)}
				ADD COLUMN ${sql.ref(columnName)} ${sql.raw(columnType)} NOT NULL DEFAULT '[]'
			`.execute(conn);
		else if (options?.required && options?.defaultValue !== void 0) {
			const defaultVal = this.formatDefaultValue(options.defaultValue, fieldType);
			await sql`
				ALTER TABLE ${sql.ref(tableName)}
				ADD COLUMN ${sql.ref(columnName)} ${sql.raw(columnType)} NOT NULL DEFAULT ${sql.raw(defaultVal)}
			`.execute(conn);
		} else if (options?.required) {
			const defaultVal = this.getEmptyDefault(fieldType);
			await sql`
				ALTER TABLE ${sql.ref(tableName)}
				ADD COLUMN ${sql.ref(columnName)} ${sql.raw(columnType)} NOT NULL DEFAULT ${sql.raw(defaultVal)}
			`.execute(conn);
		} else await sql`
				ALTER TABLE ${sql.ref(tableName)}
				ADD COLUMN ${sql.ref(columnName)} ${sql.raw(columnType)}
			`.execute(conn);
	}
	/**
	* Drop a column from a content table
	*/
	async dropColumn(collectionSlug, fieldSlug, db) {
		const tableName = this.getTableName(collectionSlug);
		const columnName = this.getColumnName(fieldSlug);
		await sql`
			ALTER TABLE ${sql.ref(tableName)}
			DROP COLUMN ${sql.ref(columnName)}
		`.execute(db ?? this.db);
	}
	/**
	* Check if a collection has any content
	*/
	async collectionHasContent(slug, db = this.db) {
		const tableName = this.getTableName(slug);
		try {
			return ((await sql`
				SELECT COUNT(*) as count FROM ${sql.ref(tableName)}
				WHERE deleted_at IS NULL
			`.execute(db)).rows[0]?.count ?? 0) > 0;
		} catch {
			return false;
		}
	}
	async normalizeBlocksFieldValidation(collectionSlug, input, existing, db, checkContent = true) {
		if (input.required) throw new SchemaError("Blocks fields cannot be required", "VALIDATION_ERROR", { path: "required" });
		if (input.unique) throw new SchemaError("Blocks fields cannot be unique", "VALIDATION_ERROR", { path: "unique" });
		if (input.indexed) throw new SchemaError("Blocks fields cannot be indexed", "FIELD_NOT_INDEXABLE", { path: "indexed" });
		if (input.searchable) throw new SchemaError("Blocks fields cannot be searchable", "VALIDATION_ERROR", { path: "searchable" });
		if (input.widget !== void 0) throw new SchemaError("Blocks fields cannot use custom widgets", "VALIDATION_ERROR", { path: "widget" });
		if (input.options !== void 0) throw new SchemaError("Blocks fields do not accept widget options", "VALIDATION_ERROR", { path: "options" });
		if (input.defaultValue !== void 0 && (!Array.isArray(input.defaultValue) || input.defaultValue.length > 0)) throw new SchemaError("Blocks field defaults must be an empty array", "VALIDATION_ERROR", { path: "defaultValue" });
		const requested = input.validation ?? existing?.validation ?? {};
		const allowedTypes = requested.allowedTypes ?? [];
		if (!Array.isArray(allowedTypes) || allowedTypes.some((slug) => typeof slug !== "string")) throw new SchemaError("allowedTypes must be an array of block type slugs", "VALIDATION_ERROR", { path: "validation.allowedTypes" });
		if (new Set(allowedTypes).size !== allowedTypes.length) throw new SchemaError("allowedTypes must not contain duplicates", "VALIDATION_ERROR", { path: "validation.allowedTypes" });
		const previousAllowed = existing?.validation?.allowedTypes ?? [];
		const previousRetired = existing?.validation?.retiredTypes ?? [];
		const requestedRetired = existing ? previousRetired : requested.retiredTypes ?? [];
		if (!Array.isArray(requestedRetired) || requestedRetired.some((slug) => typeof slug !== "string")) throw new SchemaError("retiredTypes must be an array of block type slugs", "VALIDATION_ERROR", { path: "validation.retiredTypes" });
		const retiredTypes = [.../* @__PURE__ */ new Set([...requestedRetired, ...previousAllowed.filter((slug) => !allowedTypes.includes(slug))])].filter((slug) => !allowedTypes.includes(slug));
		const minItems = requested.minItems ?? 0;
		const maxItems = requested.maxItems ?? 100;
		if (!Number.isInteger(minItems) || minItems < 0) throw new SchemaError("minItems must be a non-negative integer", "VALIDATION_ERROR", { path: "validation.minItems" });
		if (!Number.isInteger(maxItems) || maxItems < 1 || maxItems > 100) throw new SchemaError(`maxItems must be an integer between 1 and 100`, "VALIDATION_ERROR", { path: "validation.maxItems" });
		if (minItems > maxItems) throw new SchemaError("minItems cannot exceed maxItems", "VALIDATION_ERROR", { path: "validation.minItems" });
		const previousMin = existing?.validation?.minItems ?? 0;
		if (checkContent && minItems > previousMin && minItems > 0 && await this.collectionHasContent(collectionSlug, db)) throw new SchemaError("Raising minItems on a populated collection requires a content migration", "FIELD_UPDATE_REQUIRES_MIGRATION", { path: "validation.minItems" });
		const referenced = [.../* @__PURE__ */ new Set([...allowedTypes, ...retiredTypes])];
		if (referenced.length > 0) {
			const types = await db.selectFrom("_emdash_block_types").select([
				"id",
				"slug",
				"current_version"
			]).where("slug", "in", referenced).execute();
			const bySlug = new Map(types.map((type) => [type.slug, type]));
			for (const slug of referenced) if (!bySlug.has(slug)) throw new SchemaError(`Block type "${slug}" not found`, "BLOCK_TYPE_NOT_FOUND", { slug });
			const allowedRows = allowedTypes.map((slug) => bySlug.get(slug));
			if (allowedRows.length > 0) {
				const activeVersions = await db.selectFrom("_emdash_block_type_versions").select(["block_type_id", "version"]).where("block_type_id", "in", allowedRows.map((type) => type.id)).execute();
				for (const type of allowedRows) if (!activeVersions.some((version) => version.block_type_id === type.id && version.version === type.current_version)) throw new SchemaError(`Block type "${type.slug}" has no active version ${type.current_version}`, "BLOCK_TYPE_VERSION_CONFLICT", {
					slug: type.slug,
					version: type.current_version
				});
			}
		}
		return {
			allowedTypes,
			retiredTypes,
			minItems,
			maxItems
		};
	}
	/**
	* Get table name for a collection
	*/
	getTableName(slug) {
		validateIdentifier(slug, "collection slug");
		return `ec_${slug}`;
	}
	/**
	* Get column name for a field
	*/
	getColumnName(slug) {
		validateIdentifier(slug, "field slug");
		return slug;
	}
	/**
	* Validate a slug
	*/
	validateSlug(slug, type) {
		if (!slug || typeof slug !== "string") throw new SchemaError(`${type} slug is required`, "INVALID_SLUG");
		if (!SCHEMA_SLUG_PATTERN.test(slug)) throw new SchemaError(`${type} slug must start with a letter and contain only lowercase letters, numbers, and underscores`, "INVALID_SLUG");
		if (slug.length > 63) throw new SchemaError(`${type} slug must be 63 characters or less`, "INVALID_SLUG");
	}
	validateUrlPattern(urlPattern) {
		if (!urlPattern) return;
		try {
			compileUrlPattern(urlPattern);
		} catch (error) {
			throw new SchemaError(error instanceof Error ? error.message : "Invalid URL pattern", "INVALID_URL_PATTERN");
		}
	}
	/**
	* Format a default value for SQL.
	*
	* SQLite `ALTER TABLE ADD COLUMN ... DEFAULT` requires a literal constant
	* expression — parameterized values cannot be used here. We manually escape
	* single quotes and coerce types to ensure the output is safe.
	*
	* INTEGER/REAL values are coerced through `Number()` which can only produce
	* digits, `.`, `-`, `e`, `Infinity`, or `NaN` — all safe in SQL.
	* TEXT/JSON values have single quotes escaped via SQL standard doubling (`''`).
	*/
	formatDefaultValue(value, fieldType) {
		if (value === null || value === void 0) return "NULL";
		const columnType = FIELD_TYPE_TO_COLUMN[fieldType];
		if (columnType === "JSON") return `'${JSON.stringify(value).replace(SINGLE_QUOTE_PATTERN, "''")}'`;
		if (columnType === "INTEGER") {
			if (typeof value === "boolean") return value ? "1" : "0";
			const num = Number(value);
			if (!Number.isFinite(num)) return "0";
			return String(Math.trunc(num));
		}
		if (columnType === "REAL") {
			const num = Number(value);
			if (!Number.isFinite(num)) return "0";
			return String(num);
		}
		let text;
		if (typeof value === "string") text = value;
		else if (typeof value === "number" || typeof value === "boolean") text = String(value);
		else if (typeof value === "object" && value !== null) text = JSON.stringify(value);
		else text = "";
		return `'${text.replace(SINGLE_QUOTE_PATTERN, "''")}'`;
	}
	/**
	* Get empty default for a field type
	*/
	getEmptyDefault(fieldType) {
		if (fieldType === "blocks") return "'[]'";
		switch (FIELD_TYPE_TO_COLUMN[fieldType]) {
			case "INTEGER": return "0";
			case "REAL": return "0.0";
			case "JSON": return "'null'";
			default: return "''";
		}
	}
	/**
	* Map a collection row to a Collection object
	*/
	mapCollectionRow = (row) => {
		const moderation = row.comments_moderation;
		return {
			id: row.id,
			slug: row.slug,
			label: row.label,
			labelSingular: row.label_singular ?? void 0,
			description: row.description ?? void 0,
			icon: row.icon ?? void 0,
			admin: parseCollectionAdmin(row.admin_config),
			supports: parseSupports(row.supports),
			source: row.source && isCollectionSource(row.source) ? row.source : void 0,
			hasSeo: row.has_seo === 1,
			titleField: row.title_field ?? void 0,
			dateField: row.date_field ?? void 0,
			urlPattern: row.url_pattern ?? void 0,
			routable: row.routable !== 0,
			hidden: row.hidden === 1,
			sortOrder: row.sort_order ?? void 0,
			group: row.nav_group ?? void 0,
			commentsEnabled: row.comments_enabled === 1,
			commentsModeration: moderation === "all" || moderation === "first_time" || moderation === "none" ? moderation : "first_time",
			commentsClosedAfterDays: row.comments_closed_after_days ?? 90,
			commentsAutoApproveUsers: row.comments_auto_approve_users === 1,
			editLocking: row.edit_locking !== 0,
			createdAt: row.created_at,
			updatedAt: row.updated_at
		};
	};
	/**
	* Map a field row to a Field object
	*/
	mapFieldRow = (row) => {
		const validation = row.validation ? JSON.parse(row.validation) : void 0;
		const unsupportedType = isFieldType(row.type) ? row.type === "repeater" ? findUnsupportedRepeaterSubFieldType(validation) : void 0 : {
			type: row.type,
			path: "type"
		};
		return {
			id: row.id,
			collectionId: row.collection_id,
			slug: row.slug,
			label: row.label,
			type: isFieldType(row.type) ? row.type : "string",
			unsupportedType,
			columnType: isColumnType(row.column_type) ? row.column_type : "TEXT",
			required: row.required === 1,
			unique: row.unique === 1,
			defaultValue: row.default_value ? JSON.parse(row.default_value) : void 0,
			validation,
			widget: row.widget ?? void 0,
			options: row.options ? JSON.parse(row.options) : void 0,
			sortOrder: row.sort_order,
			searchable: row.searchable === 1,
			indexed: row.indexed === 1,
			translatable: row.translatable !== 0,
			createdAt: row.created_at
		};
	};
	/**
	* Discover orphaned content tables
	*
	* Finds ec_* tables that exist in the database but don't have a
	* corresponding entry in _emdash_collections.
	*/
	async discoverOrphanedTables() {
		const allTables = await listTablesLike(this.db, "ec_%");
		const registered = await this.listCollections();
		const registeredSlugs = new Set(registered.map((c) => c.slug));
		const orphans = [];
		for (const tableName of allTables) {
			const slug = tableName.replace(EC_PREFIX_PATTERN, "");
			if (!registeredSlugs.has(slug)) try {
				const countResult = await sql`
						SELECT COUNT(*) as count FROM ${sql.ref(tableName)}
						WHERE deleted_at IS NULL
					`.execute(this.db);
				orphans.push({
					slug,
					tableName,
					rowCount: countResult.rows[0]?.count ?? 0
				});
			} catch {
				orphans.push({
					slug,
					tableName,
					rowCount: 0
				});
			}
		}
		return orphans;
	}
	/**
	* Register an orphaned table as a collection
	*
	* Creates a _emdash_collections entry for an existing ec_* table.
	*/
	async registerOrphanedTable(slug, options) {
		const tableName = this.getTableName(slug);
		if (await isMediaUsageCollectionSlugDeleting(this.db, slug)) throw new SchemaError(`Collection "${slug}" is already registered`, "COLLECTION_EXISTS");
		if (!await tableExists(this.db, tableName)) throw new SchemaError(`Table "${tableName}" does not exist`, "TABLE_NOT_FOUND");
		const existing = await this.getCollection(slug);
		if (await isMediaUsageCollectionSlugDeleting(this.db, slug)) throw new SchemaError(`Collection "${slug}" is already registered`, "COLLECTION_EXISTS");
		if (existing && !await canResumeMediaUsageCollectionCapture(this.db, {
			collectionId: existing.id,
			collectionSlug: existing.slug
		})) throw new SchemaError(`Collection "${slug}" is already registered`, "COLLECTION_EXISTS");
		const proposedId = existing?.id ?? ulid();
		const label = options?.label || this.slugToLabel(slug);
		let collectionRegistered = false;
		try {
			const capture = await prepareMediaUsageCollectionCapture(this.db, {
				collectionId: proposedId,
				collectionSlug: slug,
				registeredCollectionId: existing?.id
			});
			if (capture.captureRequired) {
				await installPreparedMediaUsageCollectionCapture(this.db, {
					collectionId: capture.collectionId,
					collectionSlug: slug
				});
				await markMediaUsageCollectionCaptureReady(this.db, {
					collectionId: capture.collectionId,
					collectionSlug: slug
				});
			}
			if (!capture.registrationExists) {
				await this.db.insertInto("_emdash_collections").values({
					id: capture.collectionId,
					slug,
					label,
					label_singular: options?.labelSingular ?? null,
					description: options?.description ?? null,
					icon: null,
					supports: JSON.stringify([]),
					source: "discovered",
					has_seo: 0,
					url_pattern: null
				}).execute();
				collectionRegistered = true;
			}
			if (capture.captureRequired) await finalizeMediaUsageCollectionCapture(this.db, {
				collectionId: capture.collectionId,
				collectionSlug: slug
			});
			const collection = await this.getCollection(slug);
			if (!collection) throw new SchemaError("Failed to register orphaned table", "REGISTER_FAILED");
			await markContentMediaUsageCollectionStaleSafely(this.db, slug, "CONTENT_USAGE_STALE");
			this.notifyTypegen();
			return collection;
		} catch (error) {
			if (collectionRegistered) await markContentMediaUsageCollectionStaleSafely(this.db, slug, "CONTENT_USAGE_STALE");
			throw error;
		}
	}
	/**
	* Convert slug to human-readable label
	*/
	slugToLabel(slug) {
		return slug.replace(UNDERSCORE_PATTERN, " ").replace(WORD_BOUNDARY_PATTERN, (c) => c.toUpperCase());
	}
};
export { markContentMediaUsageCollectionStale as A, selectByKeys as B, findNonTranslatableSiblingContentIds as C, insertRows as D, getPortableTableSpecForKind as E, processMediaUsageWorkAfterWrite as F, updateColumns as H, recordCodecs as I, refreshContentMediaUsageAfterWrite as L, mediaUsageErrorDetails as M, processDueMediaUsageCollectionDeletions as N, loadContentMediaUsageFields as O, processMediaUsageCollectionDeletion as P, registry_exports as R, estimateStatements as S, firstDifference as T, validateBlockFields as U, selectExportedColumns as V, withContentUsageCollectionLock as W, decodeRow as _, MEDIA_USAGE_CONTENT_SOURCE_VARIANTS as a, encodeRecord as b, PORTABLE_TABLES as c, assertColumnCoverage as d, assertLoadedColumnCoverage as f, decodeContentRow as g, contentColumnSpecs as h, CONTENT_TABLE_COLUMNS as i, markContentMediaUsageCollectionStaleSafely as j, loadContentMediaUsageSnapshotsBatch as k, SchemaError as l, codecForColumnType as m, CONTENT_MEDIA_USAGE_ADAPTER_ID as n, MediaUsageBlockResolutionError as o, buildContentMediaUsageSourceKey as p, CONTENT_MEDIA_USAGE_COLLECTION_SCOPE as r, MediaUsageFieldDiscoveryError as s, BlockTypeRegistry as t, SchemaRegistry as u, deleteContentMediaUsage as v, fingerprintBlockFields as w, encodeValue as x, encodeColumn as y, runMediaUsageMaintenanceStep as z };
