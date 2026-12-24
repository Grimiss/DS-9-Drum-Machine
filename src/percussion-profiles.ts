import type {KitId} from "./kits.ts";
export type Band={hz:number;q:number;kind:"bandpass"|"highpass";gain:number;tail:number};
export type Partial={hz:number;wave:OscillatorType;gain:number;tail:number};
export type PercussionVoice={
 name:string; bank:"none"|"sum"|"ring"; frequencies:readonly number[];
 noise:number;metal:number;bands:readonly Band[];partials:readonly Partial[];
 colour:number;attack:number;extension?:boolean;
};
type MetalBank="none"|"sum"|"ring";
const bp=(hz:number,q:number,gain:number,tail:number):Band=>({hz,q,gain,tail,kind:"bandpass"});
const hp=(hz:number,gain:number,tail:number):Band=>({hz,q:.7,gain,tail,kind:"highpass"});
const part=(hz:number,gain:number,tail:number,wave:OscillatorType="sine"):Partial=>({hz,gain,tail,wave});
const metallic=(name:string,bank:MetalBank,frequencies:readonly number[],noise:number,metal:number,bands:Band[],colour:number,partials:Partial[]=[],attack=.0015,extension=false):PercussionVoice=>({name,bank,frequencies,noise,metal,bands,partials,colour,attack,extension});
const wood=(name:string,partials:Partial[],bands:Band[],colour:number,extension=false):PercussionVoice=>metallic(name,"none",[],bands.length?.55:0,0,bands,colour,partials,.0008,extension);
const metal08=[205,304,370,523,800,1048];
const metal06=[223,312,408,558,732,1150]; // independent voicing target, not measured component values
const ring55=[310,432,613,829,1110,1740];
const clink78=[380,607,971];
const classic=[317,521,843,1171,1663,2381];
const drift=[173,251,389,557,809,1217];
type Bank=readonly [PercussionVoice,PercussionVoice,PercussionVoice,PercussionVoice,PercussionVoice,PercussionVoice,PercussionVoice];
// Closed hat, open hat, claves, percussion A/B, cymbal A/B. The layouts below
// are deliberately original engineering targets, not claims of measured hardware.
// Added voices on machines with fewer sounds are marked extension.
export const percussionProfiles:Record<KitId,Bank>={
 "808":[
   metallic("CLOSED HI-HAT","sum",metal08,.12,.95,[bp(7900,1.05,.82,.075),hp(10100,.45,.045)],14500,[],.0008),
   metallic("OPEN HI-HAT","sum",metal08,.13,.95,[bp(6900,.95,.8,.44),hp(10000,.45,.27)],14500),
   wood("CLAVES",[part(2500,.83,.09),part(3900,.10,.018)],[bp(4500,1.4,.08,.008)],9400),
   wood("COWBELL",[part(540,.36,.38,"square"),part(800,.33,.31,"square")],[bp(2100,1.3,.09,.04)],3400),
   wood("RIMSHOT",[part(455,.31,.043),part(1667,.63,.057),part(3200,.12,.012)],[bp(4300,.9,.20,.009)],10000),
   metallic("CYMBAL","sum",metal08,.12,.94,[bp(3430,1.05,.78,2.25),bp(7900,.86,.54,1.45),hp(10500,.31,.37)],14600,[],.003),
   metallic("DARK CYMBAL","sum",metal08,.25,.72,[bp(2800,1.3,.8,1.15),bp(5550,.8,.47,.54)],10300,[part(1072,.08,.21)],.002,true),
 ],
 "909":[
   metallic("CLOSED HI-HAT","none",[],1,0,[bp(5200,.85,.39,.066),bp(8400,1.35,.77,.105),hp(11400,.38,.07)],15000,[part(2393,.035,.038),part(3990,.05,.052)],.001),
   metallic("OPEN HI-HAT","none",[],1,0,[bp(4800,.8,.46,.54),bp(7700,1.4,.76,.78),hp(11200,.42,.45)],15300,[part(1750,.05,.14),part(3297,.08,.29)],.001),
   wood("WOOD CLICK",[part(1990,.7,.045),part(2951,.15,.018)],[bp(4700,1.1,.20,.01)],10300,true),
   wood("RIMSHOT",[part(890,.53,.075),part(1737,.35,.048),part(3540,.13,.015)],[bp(3700,.8,.28,.014)],12500),
   wood("SHAKER",[],[bp(6200,.85,.70,.13),hp(9400,.42,.055)],15500,true),
   metallic("CRASH","none",[],1,0,[bp(2920,.6,.62,3.8),bp(5600,.85,.65,2.65),bp(9400,.7,.48,1.23),hp(12000,.22,.52)],15400,[part(1673,.035,.65),part(2461,.047,.94),part(3853,.035,.78),part(5987,.024,.37)],.003),
   metallic("RIDE","none",[],1,0,[bp(3900,1.6,.38,2.25),bp(7100,1.65,.39,1.05),hp(10500,.22,.20)],14300,[part(837,.095,2.6),part(1727,.15,1.8),part(2611,.12,1.3),part(4267,.065,.66),part(6931,.05,.36)],.001),
 ],
 "606":[
   metallic("CLOSED HI-HAT","sum",metal06,.055,1,[bp(9200,1.6,.84,.062),hp(11700,.38,.033)],16000,[],.0007),
   metallic("OPEN HI-HAT","sum",metal06,.09,.96,[bp(8250,1.25,.84,.34),hp(10600,.35,.20)],15600),
   wood("CLAVE TICK",[part(2930,.76,.042),part(4200,.14,.012)],[hp(6200,.1,.005)],12500,true),
   wood("RIM TICK",[part(1210,.58,.055),part(2470,.25,.028)],[hp(5100,.1,.008)],13000,true),
   wood("METAL TAP",[part(771,.34,.12,"square"),part(1280,.25,.092,"square")],[bp(4100,2,.12,.03)],7000,true),
   metallic("THIN CYMBAL","sum",metal06,.07,1,[bp(4350,1.6,.58,1.35),bp(9000,1.0,.62,.75),hp(11800,.23,.22)],16000,[],.0015),
   metallic("SPLASH","sum",metal06,.18,.88,[bp(6300,1.4,.72,.56),hp(10600,.38,.19)],15700,[],.001,true),
 ],
 "cr78":[
   metallic("CLOSED HI-HAT","none",[],1,0,[bp(4100,1.35,.68,.055),bp(6700,1.9,.26,.042)],9000,[],.0015),
   metallic("OPEN HI-HAT","none",[],1,0,[bp(4050,1.15,.62,.23),bp(6450,1.4,.31,.17)],9200,[],.002,true),
   wood("CLAVES",[part(2630,.76,.068),part(1490,.13,.027)],[bp(3200,2,.07,.009)],6200),
   wood("MARACAS",[],[bp(4100,.9,.72,.10),hp(5900,.34,.063)],10000),
   wood("COWBELL",[part(555,.38,.25,"square"),part(800,.32,.19,"square")],[bp(2250,1.4,.07,.028)],4200),
   metallic("SOFT CYMBAL","none",[],1,0,[bp(3100,1.2,.72,.8),bp(5600,1.5,.48,.60),hp(8200,.09,.14)],9500,[],.004),
   metallic("METALLIC BEAT","sum",clink78,.03,.95,[bp(2800,2,.64,.17),bp(5300,2.8,.31,.085)],8200,[part(1121,.1,.09)],.001),
 ],
 "kr55":[
   metallic("CLOSED HI-HAT","ring",ring55,.04,.96,[bp(5850,1.2,.70,.070),hp(8100,.24,.036)],11600,[],.001),
   metallic("OPEN HI-HAT","ring",ring55,.07,.96,[bp(5150,1.2,.71,.28),hp(7600,.26,.15)],11500),
   wood("WOOD CLAVES",[part(2120,.74,.075),part(3230,.14,.028)],[bp(2700,1.8,.1,.011)],7300),
   wood("COWBELL",[part(620,.41,.25,"square"),part(912,.31,.17,"square")],[bp(2500,1.2,.06,.02)],4500),
   wood("LOW CONGA",[part(270,.7,.23),part(515,.19,.09),part(880,.12,.04)],[bp(1900,1.5,.16,.012)],5900),
   metallic("RING CYMBAL","ring",ring55,.03,.92,[bp(3300,1.25,.64,1.6),bp(6600,1.2,.58,.91)],11200,[],.002),
   metallic("SHORT RING","ring",ring55,.08,.82,[bp(4700,1.6,.65,.58),hp(8200,.28,.21)],11600,[part(1427,.06,.12)],.001,true),
 ],
 "sr88":[
   metallic("CLOSED HI-HAT","none",[],1,0,[bp(5350,1.2,.69,.085),hp(7800,.18,.046)],10800,[],.0018),
   metallic("OPEN HI-HAT","none",[],1,0,[bp(4440,1,.75,.32),hp(7200,.30,.15)],11000,[],.002,true),
   wood("CLAVE CLICK",[part(1910,.75,.058),part(2990,.10,.018)],[bp(3600,1.8,.08,.014)],7400,true),
   wood("WOODBLOCK",[part(970,.63,.15),part(1790,.24,.067)],[bp(3500,1.3,.12,.011)],7700,true),
   wood("PERC TICK",[part(1440,.45,.078,"triangle"),part(2220,.23,.039)],[bp(4800,.9,.25,.025)],9700,true),
   metallic("CYMBAL","none",[],1,0,[bp(3880,.9,.79,.96),bp(7050,1.2,.48,.66),hp(9000,.13,.15)],11100,[part(1387,.04,.23)],.003),
   metallic("SHORT CYMBAL","none",[],1,0,[bp(5300,1.2,.77,.37),hp(8100,.34,.16)],11500,[],.002,true),
 ],
 "classic":[
   metallic("CLOSED HI-HAT","sum",classic,.37,.62,[bp(6900,1,.7,.096),hp(10200,.24,.052)],14500),
   metallic("OPEN HI-HAT","sum",classic,.40,.65,[bp(5800,.86,.68,.45),hp(9100,.32,.24)],14300),
   wood("CLAVES",[part(2090,.72,.082),part(3310,.14,.025)],[bp(5000,1.1,.13,.009)],10500),
   wood("BELL",[part(684,.35,.34,"square"),part(981,.28,.24,"square")],[bp(3500,1.25,.14,.024)],6300),
   wood("RIM CLICK",[part(810,.43,.075),part(1920,.4,.056)],[bp(4200,1.2,.27,.013)],11800),
   metallic("WASH CYMBAL","sum",classic,.63,.42,[bp(3000,.9,.65,2.5),bp(6900,.75,.6,1.55),hp(9800,.19,.32)],13700,[],.003),
   metallic("BELL RIDE","none",[],.85,0,[bp(5000,1.3,.48,1.7),hp(9000,.27,.4)],14500,[part(1241,.15,1.3),part(2187,.14,.81),part(3731,.1,.53)],.001),
 ],
 "ambient":[
   metallic("DUST HAT","none",[],1,0,[bp(2700,1.6,.72,.22),bp(5150,1.0,.33,.11)],8100,[],.004),
   metallic("OPEN DUST HAT","sum",drift,.65,.26,[bp(3750,1.1,.64,1.15),bp(6300,1,.42,.6)],9800,[],.009),
   wood("MUTED WOOD",[part(940,.65,.24),part(1453,.17,.10)],[bp(2400,2,.13,.045)],5200),
   wood("HOLLOW BELL",[part(337,.34,.85),part(797,.26,.64),part(1321,.16,.32)],[bp(3600,1.1,.10,.055)],7300),
   wood("DUST PERC",[],[bp(1800,1.7,.74,.52),bp(4200,1.3,.35,.17)],6800),
   metallic("DARK WASH","sum",drift,.74,.29,[bp(1850,.95,.64,4.6),bp(3800,1.1,.49,3.4),hp(6000,.17,.85)],9300,[part(1127,.045,2.5)],.035),
   metallic("SHIMMER RIDE","none",[],.85,0,[bp(3300,1.8,.43,4),bp(6100,1.4,.4,2.2)],10500,[part(713,.12,3.8),part(1723,.11,2.8),part(3343,.065,1.7)],.008),
 ],
};
export function percussionProfile(kit:KitId,lane:number,variant:number):PercussionVoice|undefined{
 const i=lane===2?0:lane===3?1:lane===5?2:lane===7?(variant===2?4:3):lane===8?(variant===2?6:5):-1;
 if(i===-1)return undefined;return percussionProfiles[kit]?.[i];
}
export function factoryVoiceName(kit:KitId,lane:number,variant:number,fallback:string){
 return percussionProfile(kit,lane,variant)?.name??(lane===6?(variant===2?"HIGH TOM":"LOW TOM"):fallback);
}
export function percussionDuration(p:PercussionVoice,decay:number){
 const factor=2**((Math.max(0,Math.min(1,decay))-.5)*3);
 return Math.max(.02,Math.min(12,Math.max(...p.bands.map(b=>b.tail),...p.partials.map(b=>b.tail))*factor));
}
