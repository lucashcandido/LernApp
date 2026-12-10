// ===== CSmon (ICS): types, moves, species, items =====
// Original creatures and names. Only the game principle follows the pocket-monster classics.
const HG={};
HG.TYPES={
 dat:{n:"Daten",c:"#a8a29a"},bin:{n:"Binär",c:"#3d8fd6"},alg:{n:"Algorithmus",c:"#f08a3c"},log:{n:"Logik",c:"#5b6ee0"},
 hw:{n:"Hardware",c:"#e04a3f"},net:{n:"Netzwerk",c:"#33c1d1"},cod:{n:"Software",c:"#2fae94"},eth:{n:"Ethik",c:"#ef7fb1"},mal:{n:"Malware",c:"#4a4a58"}};
// Type chart: attacker → defender. Every rule has a reason from the course.
HG.EFF=[
 ["bin","dat",2,"All data is ultimately encoded in binary."],
 ["alg","dat",2,"An algorithm processes data step by step."],
 ["log","bin",2,"Logic gates compute directly with 0 and 1."],
 ["log","alg",2,"Every loop and branch depends on a Boolean condition."],
 ["hw","log",2,"Gates are built from transistors – logic becomes hardware."],
 ["alg","hw",2,"A better algorithm (O(n log n) instead of O(n²)) beats faster hardware."],
 ["net","hw",2,"A cluster of networked servers beats any single machine."],
 ["cod","hw",2,"The OS and drivers control the hardware."],
 ["cod","net",2,"Protocols are software: TCP/IP rules every packet."],
 ["mal","cod",2,"Malware infects programs."],
 ["mal","net",2,"Botnets flood networks with DDoS attacks."],
 ["eth","mal",2,"Ethics and security awareness stop malware."],
 ["cod","mal",2,"Updates and patches close security holes."],
 ["net","dat",2,"Data travels the network in packets."],
 ["eth","dat",2,"The ACM code protects privacy and personal data."],
 ["dat","bin",.5,"Raw data is just bits in the end."],
 ["bin","log",.5,"A truth table already knows every bit combination."],
 ["hw","net",.5,"A single machine can't take down a fault-tolerant network."],
 ["mal","eth",.5,"People who follow the code of ethics don't fall for malware."],
 ["alg","log",.5,"Every algorithm is bound by its conditions."],
 ["net","cod",.5,"Without protocol software no packet arrives."],
 ["log","hw",.5,"A formula only becomes real as a circuit."],
 ["dat","alg",.5,"Unsorted data gets sorted away."],
 ["dat","net",.5,"A firewall filters unwanted data."]];
HG.eff=(a,d)=>{let m=1,why=[];d.forEach(t=>{const r=HG.EFF.find(e=>e[0]===a&&e[1]===t);if(r){m*=r[2];why.push(r[3]);}});return {m,why};};

// Moves. p = power, e = effect (conf/poison/sleep = status chance, heal = share, shield, raise/lower = stat ±1)
HG.MOVES={
 rempler:{n:"Rempler",t:"dat",p:35},
 rohdaten:{n:"Rohdatenwurf",t:"dat",p:45},datenflut:{n:"Datenflut",t:"dat",p:60,e:{conf:.2}},bigdata:{n:"Big Data",t:"dat",p:90},sammeln:{n:"Data Mining",t:"dat",p:0,e:{raise:"atk"}},
 bitflip:{n:"Bit-Flip",t:"bin",p:45},hexhieb:{n:"Hex-Hieb",t:"bin",p:65},zweierk:{n:"Zweierkomplement",t:"bin",p:90},paritaet:{n:"Paritätsschild",t:"bin",p:0,e:{shield:1}},
 bubblesort:{n:"Bubble Sort",t:"alg",p:45},binsuche:{n:"Binärsuche",t:"alg",p:65},quicksort:{n:"Quicksort",t:"alg",p:90},rekursion:{n:"Rekursion",t:"alg",p:0,e:{raise:"atk"}},
 undgatter:{n:"UND-Gatter",t:"log",p:45},xorstrahl:{n:"XOR-Strahl",t:"log",p:65,e:{conf:.15}},wahrheit:{n:"Wahrheitstafel",t:"log",p:90},negation:{n:"Negation",t:"log",p:0,e:{lower:"def"}},
 taktschlag:{n:"Taktschlag",t:"hw",p:45},cachehieb:{n:"Cache-Hieb",t:"hw",p:65},petaflops:{n:"PetaFLOPS",t:"hw",p:95},kuehlung:{n:"Wasserkühlung",t:"hw",p:0,e:{heal:.35}},
 ping:{n:"Ping",t:"net",p:45},paketflut:{n:"Paketflut",t:"net",p:65},glasfaser:{n:"Glasfaserstrahl",t:"net",p:90},handshake:{n:"TCP-Handshake",t:"net",p:0,e:{raise:"def"}},
 kompilieren:{n:"Kompilieren",t:"cod",p:45},treiberstoss:{n:"Treiberstoß",t:"cod",p:65},kernelpanik:{n:"Kernel Panic",t:"cod",p:90,e:{conf:.2}},patch:{n:"Patch",t:"cod",p:0,e:{heal:.4,cure:1}},
 acmkodex:{n:"ACM-Kodex",t:"eth",p:45},datenschutz:{n:"Datenschutz",t:"eth",p:65,e:{lower:"atk"}},fairness:{n:"Fairnessprinzip",t:"eth",p:90},gewissen:{n:"Gutes Gewissen",t:"eth",p:0,e:{heal:.3,cure:1}},
 wurm:{n:"Wurm",t:"mal",p:45,e:{poison:.3}},trojaner:{n:"Trojaner",t:"mal",p:65},ddos:{n:"DDoS",t:"mal",p:90},ransomware:{n:"Ransomware",t:"mal",p:0,e:{sleep:.7}}};
HG.TM={dat:["rohdaten","datenflut","bigdata","sammeln"],bin:["bitflip","hexhieb","zweierk","paritaet"],alg:["bubblesort","binsuche","quicksort","rekursion"],
 log:["undgatter","xorstrahl","wahrheit","negation"],hw:["taktschlag","cachehieb","petaflops","kuehlung"],net:["ping","paketflut","glasfaser","handshake"],
 cod:["kompilieren","treiberstoss","kernelpanik","patch"],eth:["acmkodex","datenschutz","fairness","gewissen"],mal:["wurm","trojaner","ddos","ransomware"]};

// Species: [id, name, types, body, colour, accent, [HP,Atk,Def,Spd], evolution [level, target] | null, stage, line, dex text, options]
HG.SP={};
const _sp=(id,n,t,body,col,col2,b,evo,stage,line,dex,o)=>{let h=0;for(const ch of line)h=(h*31+ch.charCodeAt(0))|0;
 HG.SP[id]=Object.assign({id,n,t,body,col,col2,b,evo,stage,line,seed:Math.abs(h)*7+stage*101,lineSeed:Math.abs(h),dex,exp:Math.round((b[0]+b[1]+b[2]+b[3])/4*(1+stage*.25)),rate:stage},o||{});};
// Starters
_sp("bitling","Bitling",["bin"],"blob","#3d8fd6","#f2c230",[50,48,52,45],[16,"nibblet"],1,"bitling","Can only say 0 or 1. With n of its friends it can show 2ⁿ different values.");
_sp("nibblet","Nibblet",["bin"],"blob","#3d8fd6","#f2c230",[68,66,70,60],[34,"bytegon"],2,"bitling","Made of 4 bits – exactly one hexadecimal digit. Its favourite number is F (1111).");
_sp("bytegon","Bytegon",["bin","hw"],"blob","#3d8fd6","#f2c230",[90,88,95,78],null,3,"bitling","8 bits strong, so it can take 256 shapes. It stores negative numbers in two's complement without breaking a sweat.");
_sp("sortlet","Sortlet",["alg"],"quad","#f08a3c","#f4f1ea",[45,55,42,58],[16,"quicksorter"],1,"sortlet","Compares neighbours and swaps them, again and again. For n items it needs at most n(n−1)/2 swaps.");
_sp("quicksorter","Quicksorter",["alg"],"quad","#f08a3c","#f4f1ea",[62,76,58,78],[34,"algoron"],2,"sortlet","Picks a pivot and splits the herd in two. Usually much faster than bubble sort.");
_sp("algoron","Algoron",["alg","log"],"quad","#f08a3c","#f4f1ea",[82,100,78,96],null,3,"sortlet","Every step it takes is unambiguous, executable and finite – a perfect algorithm.");
_sp("gatelet","Gatelet",["log"],"biped","#5b6ee0","#f4f1ea",[55,45,55,40],[16,"flipflop"],1,"gatelet","Has two inputs and one output. Only opens when both inputs are 1 – an AND gate.");
_sp("flipflop","Flipflop",["log"],"biped","#5b6ee0","#f4f1ea",[75,62,72,52],[34,"boolgon"],2,"gatelet","Remembers one bit by feeding its output back into its gates. Memory made of logic.");
_sp("boolgon","Boolgon",["log","hw"],"biped","#5b6ee0","#f4f1ea",[98,84,90,70],null,3,"gatelet","Turns any Boolean formula into a circuit. Its truth tables have 2ⁿ rows for n variables.");
// Unit 1–2
_sp("pixi","Pixi",["dat"],"bird","#a8a29a","#f2c230",[40,42,38,56],[12,"pixeleon"],1,"pixi","A single pixel. On its own it means nothing – only in context does data become information.");
_sp("pixeleon","Pixeleon",["dat","bin"],"bird","#a8a29a","#f2c230",[63,64,58,80],null,2,"pixi","Stores its colour as 8 bits per channel: red, green, blue. That's 16.7 million possible looks.");
_sp("datling","Datling",["dat"],"blob","#c8c4bc","#3d8fd6",[45,40,42,48],[18,"infodor"],1,"datling","Collects raw data all day. Input, processing, output – that's its whole life.");
_sp("infodor","Infodor",["dat","eth"],"blob","#c8c4bc","#3d8fd6",[70,68,66,70],null,2,"datling","Has learned to turn data into information and information into knowledge.");
_sp("asciat","Asciat",["bin","dat"],"quad","#f2c230","#3a3a48",[50,46,50,52],null,1,"asciat","Meows in 7-bit ASCII. Capital A is 65, lowercase a is 97.");
_sp("unicodon","Unicodon",["bin","dat"],"quad","#9fd0f5","#3d6fd6",[62,56,64,50],null,1,"unicodon","Knows characters from every language and even emojis. Unicode leaves ASCII far behind.");
_sp("octling","Octling",["bin"],"serpent","#e8b04a","#8a5a12",[50,52,46,52],[22,"hexapod"],1,"octling","Groups bits in threes – one octal digit each. Octal 10 is binary 1000.");
_sp("hexapod","Hexapod",["bin"],"serpent","#e8b04a","#8a5a12",[76,82,66,76],null,2,"octling","Groups bits in fours. FF, 0x1A, #e04a3f – it speaks fluent hexadecimal.");
_sp("parix","Parix",["bin","log"],"floater","#9fd0f5","#5b6ee0",[48,44,56,58],null,1,"parix","Adds an extra bit so that the number of ones is always even. Spots single bit errors instantly.",{time:"nacht"});
// Unit 3
_sp("stackling","Stackling",["alg"],"blob","#f08a3c","#b8541b",[52,46,54,40],[24,"stacktor"],1,"stackling","Last in, first out. Whatever you put on top comes off first.");
_sp("stacktor","Stacktor",["alg","dat"],"blob","#f08a3c","#b8541b",[80,70,82,55],null,2,"stackling","A tower of plates. Push and pop are its only moves – but they are fast.");
_sp("queuey","Queuey",["alg"],"bird","#f2c230","#f08a3c",[46,50,44,64],null,1,"queuey","First in, first out. Waits patiently in line like a print queue.");
_sp("treelet","Treelet",["alg"],"quad","#5fa83c","#2f5e1c",[54,52,54,46],[26,"binarbor"],1,"treelet","Every branch splits into at most two. Its root is at the top – computer scientists draw trees upside down.");
_sp("binarbor","Binarbor",["alg","log"],"quad","#5fa83c","#2f5e1c",[84,80,86,62],null,2,"treelet","A sorted binary tree: left smaller, right bigger. It finds any value in about log₂ n steps.");
_sp("linkat","Linkat",["alg","dat"],"serpent","#b0683e","#f4f1ea",[52,54,48,58],null,1,"linkat","Each body segment points to the next one. Inserting in the middle is easy, jumping to the end is slow.");
_sp("jumpix","Jumpix",["alg"],"quad","#f08a3c","#e04a3f",[48,58,40,70],null,1,"jumpix","Jumps √n items ahead, then walks back step by step. Jump search only works on sorted lists.");
// Unit 4
_sp("xorb","Xorb",["log"],"floater","#5b6ee0","#ef7fb1",[48,56,46,60],[28,"xorbit"],1,"xorb","Lights up only if its two inputs differ. Exclusive OR.",{time:"nacht"});
_sp("xorbit","Xorbit",["log"],"floater","#5b6ee0","#ef7fb1",[70,84,64,84],null,2,"xorb","Combines XOR and AND into a half adder and adds two bits in a flash.",{time:"nacht"});
_sp("nandit","Nandit",["log","hw"],"biped","#2f3c99","#f2c230",[58,58,60,46],null,1,"nandit","A NAND gate. Clever engineers can build every other gate from NANDs alone.");
_sp("tautolo","Tautolo",["log","eth"],"blob","#9a8fe0","#f4f1ea",[64,42,66,40],null,1,"tautolo","Always true, no matter what you assign. p ∨ ¬p is its motto.");
_sp("implix","Implix",["log"],"bird","#5b6ee0","#f2c230",[46,54,44,62],null,1,"implix","Says “if p then q”. It is only lying when p is true and q is false.");
// Unit 5
_sp("cachet","Cachet",["hw"],"blob","#e04a3f","#f2c230",[50,56,48,62],[30,"cacheon"],1,"cachet","Lives right on the CPU chip. Small but very fast – the L1 cache.");
_sp("cacheon","Cacheon",["hw"],"blob","#e04a3f","#f2c230",[76,86,70,92],null,2,"cachet","Keeps L1, L2 and L3 in its three heads. Data it doesn't have, it fetches from RAM.");
_sp("ramster","Ramster",["hw","dat"],"quad","#d8a070","#e04a3f",[54,50,52,58],[26,"gigaram"],1,"ramster","Stores everything you are working on – and forgets it all when the power goes off. Volatile.");
_sp("gigaram","Gigaram",["hw","dat"],"quad","#d8a070","#e04a3f",[84,76,80,82],null,2,"ramster","32 GB of memory in one beast. The OS is loaded into it first when the computer boots.");
_sp("busby","Busby",["hw","net"],"serpent","#e8b04a","#3a3a48",[56,54,56,56],null,1,"busby","Carries addresses, control signals and data on its back – address bus, control bus, data bus.");
_sp("registar","Registar",["hw","bin"],"biped","#e04a3f","#3d8fd6",[52,60,50,60],null,1,"registar","Wears five badges: PC, MAR, MDR, AC and CIR. Always knows the next instruction.");
_sp("flopsel","Flopsel",["hw"],"bird","#8f231c","#f2c230",[50,64,44,70],null,1,"flopsel","Measures its strength in FLOPS. Supercomputers reach petaFLOPS – 10¹⁵ per second.");
// Unit 6
_sp("packeton","Packeton",["net"],"bird","#33c1d1","#16808c",[52,50,50,58],[28,"routeron"],1,"packeton","Splits every message into packets with sender and receiver IP addresses.");
_sp("routeron","Routeron",["net"],"bird","#33c1d1","#16808c",[80,78,76,86],null,2,"packeton","Reads the IP address of each packet and sends it only where it needs to go. Also works as a firewall.");
_sp("pinglet","Pinglet",["net","dat"],"blob","#9fe0e8","#16808c",[44,48,42,66],null,1,"pinglet","Bounces a message to another host and back to check if it is reachable.");
_sp("switchel","Switchel",["net"],"quad","#33c1d1","#3a3a48",[56,52,60,50],[32,"firewalrus"],1,"switchel","Filters frames by hardware address so broadcasts don't flood the whole network.");
_sp("firewalrus","Firewalrus",["net","hw"],"quad","#33c1d1","#e04a3f",[90,80,96,60],null,2,"switchel","Blocks every packet it doesn't trust. Hackers bounce off its tusks.");
_sp("dnsling","DNSling",["net"],"floater","#7fd6c2","#16808c",[48,50,48,62],null,1,"dnsling","Remembers which name belongs to which IP address, like a phone book. Keeps recent lookups in its cache.");
_sp("wifly","Wifly",["net"],"bird","#9fd0f5","#f4f1ea",[46,52,40,72],null,1,"wifly","Flies freely within range of its access point. 2.4 GHz for distance, 5 GHz for speed.");
// Unit 7
_sp("kernelix","Kernelix",["cod"],"serpent","#2fae94","#1a6e5e",[52,52,54,50],[30,"kernelion"],1,"kernelix","The core of the operating system. Every app has to ask it before touching hardware.");
_sp("kernelion","Kernelion",["cod","hw"],"serpent","#2fae94","#1a6e5e",[86,84,86,74],null,2,"kernelix","Provides the interface, controls the hardware and runs applications – all three OS functions at once.");
_sp("biosaur","Biosaur",["cod","hw"],"quad","#5a8a50","#f2c230",[60,52,64,40],[30,"biosaurus"],1,"biosaur","Wakes up first when the power comes on. It runs the POST and then looks for an operating system.");
_sp("biosaurus","Biosaurus",["cod","hw"],"quad","#5a8a50","#f2c230",[92,82,96,58],null,2,"biosaur","Lives on a ROM chip and never forgets. Updating it is called flashing – risky business.");
_sp("driverat","Driverat",["cod"],"quad","#9a9a9a","#2fae94",[50,54,48,64],null,1,"driverat","Translates between the OS and a device controller. Every device needs its own.");
_sp("appling","Appling",["cod","dat"],"blob","#8fd27e","#2fae94",[50,48,50,54],null,1,"appling","An application at the top of the software stack. It never talks to hardware directly.");
_sp("fatling","Fatling",["cod","dat"],"blob","#e8d08a","#8a5a12",[66,44,62,36],null,1,"fatling","Keeps a table of which clusters belong to which file. FAT16 can count up to 65,536 clusters.");
_sp("chipmunk","Chipmunk",["cod","hw"],"quad","#b0683e","#f4f1ea",[46,50,48,66],null,1,"chipmunk","A tiny microcontroller: CPU, RAM and I/O pins all in one chip. Lives inside washing machines.");
_sp("bugsy","Bugsy",["mal","cod"],"biped","#5fa83c","#2a2a30",[44,52,44,64],null,1,"bugsy","Hides in code that was never tested. Beta testers are its natural enemy.");
// Unit 8
_sp("ethicorn","Ethicorn",["eth"],"floater","#ef7fb1","#f4f1ea",[54,48,56,52],[32,"acmira"],1,"ethicorn","Follows one rule above all: avoid harm.");
_sp("acmira","ACMira",["eth"],"floater","#ef7fb1","#f4f1ea",[86,78,88,74],null,2,"ethicorn","Knows the ACM Code of Ethics by heart: be honest, be fair, respect privacy and intellectual property.");
_sp("privacat","Privacat",["eth","net"],"quad","#b8457c","#f4f1ea",[54,52,56,58],null,1,"privacat","Never shares your data without asking. Hisses at trackers.");
_sp("neuronel","Neuronel",["eth","alg"],"bird","#e8b04a","#5b6ee0",[52,58,48,62],null,1,"neuronel","A tiny neural network. It is narrow AI: brilliant at one task, clueless at everything else.");
// Malware (Team Malware)
_sp("malwurm","Malwurm",["mal"],"serpent","#4a4a58","#e04a3f",[48,56,44,58],[24,"trojanox"],1,"malwurm","Copies itself from computer to computer over the network – a worm.",{time:"nacht"});
_sp("trojanox","Trojanox",["mal"],"serpent","#4a4a58","#e04a3f",[72,86,66,80],null,2,"malwurm","Looks like a useful program but carries malware inside.",{time:"nacht"});
_sp("spambot","Spambot",["mal","net"],"biped","#7a808c","#e04a3f",[50,58,46,62],null,1,"spambot","Sends a million mails a day. Part of a botnet.");
_sp("adwarg","Adwarg",["mal","dat"],"quad","#9a7a4a","#f2c230",[56,54,54,50],null,1,"adwarg","Free to use – but it shows you ads everywhere. Adware.");
// Legendary
_sp("paritor","Paritor",["bin","log"],"quad","#3d8fd6","#f4f1ea",[95,90,100,85],null,3,"paritor","One of the three error guardians. Checks whether the number of ones is even. Roams from route to route.",{legend:true});
_sp("checksumo","Checksumo",["bin","net"],"quad","#33c1d1","#f2c230",[85,100,80,100],null,3,"checksumo","One of the three error guardians. Adds up every packet to see if something changed in transit.",{legend:true});
_sp("crcerus","CRCerus",["bin","hw"],"quad","#e04a3f","#3a3a48",[100,85,90,95],null,3,"crcerus","One of the three error guardians. Three heads, one cyclic redundancy check.",{legend:true});
_sp("botnetor","Botnetor",["mal","net"],"serpent","#2a2236","#e04a3f",[105,110,90,95],null,3,"botnetor","The monster of Team Malware. Made of a million hijacked IoT devices – all still using their default password.",{legend:true});
_sp("turingon","Turingon",["eth","alg"],"bird","#f4f1ea","#2f8f5b",[110,100,105,100],null,3,"turingon","Appears only to those who truly understand computing. Nobody has ever told it apart from a human.",{legend:true});
_sp("wiederholem","Wiederholem",["dat","eth"],"biped","#8c96a3","#4f5763",[70,50,80,30],null,2,"wiederholem","Shows up exactly when something is due. Knocks again after 3, 7, 14 and 30 days.");
_sp("examinator","Examinator",["log","eth"],"serpent","#3b3f4a","#f2c230",[120,110,110,100],null,3,"examinator","The champion's monster. It asks no trick questions – only questions you must truly understand.",{hidden:true});
HG.STARTERS=["bitling","sortlet","gatelet"];
Object.values(HG.SP).forEach(s=>{const a=HG.TM[s.t[0]],b=s.t[1]?HG.TM[s.t[1]]:HG.TM.dat;
 s.learn=[[1,"rempler"],[1,a[0]],[6,a[3]],[11,b[0]],[17,a[1]],[24,b[1]],[31,a[2]],[40,b[2]]];});
HG.LEGENDS=["paritor","checksumo","crcerus"];HG.REVIEW="wiederholem";HG.BLITZMON="pinglet";

// Items
HG.ITEMS={
 trank:{n:"Trank",d:"Heilt 30 KP.",p:60,heal:30},supertrank:{n:"Supertrank",d:"Heilt 80 KP.",p:180,heal:80},hypertrank:{n:"Hypertrank",d:"Heilt alle KP.",p:400,heal:999},
 beleber:{n:"Beleber",d:"Belebt ein besiegtes Monster mit halben KP.",p:500,revive:.5},
 gegengift:{n:"Antivirus",d:"Heilt Vergiftung.",p:40,cure:"poison"},klartee:{n:"Neustart",d:"Heilt Verwirrung und Müdigkeit.",p:50,cure:"all"},
 lernball:{n:"Lernball",d:"Fängt wilde Monster. Pro Wackler eine Frage.",p:50,ball:0},superball:{n:"Superball",d:"Ein Wackler weniger.",p:150,ball:1},hyperball:{n:"Hyperball",d:"Zwei Wackler weniger.",p:300,ball:2},
 fluchtseil:{n:"Fluchtseil",d:"Bringt dich aus Höhlen und Gebäuden zum letzten Lernzentrum.",p:120,rope:1},
 sonderbonbon:{n:"Sonderbonbon",d:"Ein Monster steigt um 1 Level.",p:0,candy:1}};
HG.SHOPS=[[0,["trank","lernball","gegengift"]],[2,["superball","klartee","fluchtseil"]],[4,["supertrank","beleber"]],[6,["hyperball","hypertrank"]]];
HG.expFor=lv=>Math.floor(.8*lv*lv*lv);
HG.stats=(sp,lv)=>{const b=HG.SP[sp].b;return {hp:Math.floor(2*b[0]*lv/100)+lv+10,atk:Math.floor(2*b[1]*lv/100)+5,def:Math.floor(2*b[2]*lv/100)+5,spd:Math.floor(2*b[3]*lv/100)+5};};
HG.TXT={roamer:"Der Fehlerwächter",roamers:"Fehlerwächter"};
