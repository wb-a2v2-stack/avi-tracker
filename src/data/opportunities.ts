export interface Opportunity {
  id: string;
  opportunityNumber: string;
  name: string;
  company: string;
  aircraft: string;
  stage: string;
  owner: string;
  probability: number;
  value: number;
  closeDate: string;
  isFuelCap: boolean;
  poc?: string;
  notes?: string;
}

export const opportunities: Opportunity[] = [
  {id:"1",opportunityNumber:"042826 Eaton",name:"Eaton PUB26480",company:"Eaton",aircraft:"unknown",stage:"Engineering Phase",owner:"Mike",probability:0,value:0,closeDate:"Dec 15, 2026",isFuelCap:false,notes:"5/12/26 AVI team to pull drawings and review. Quote 23669(a) provided 6/11"},
  {id:"2",opportunityNumber:"FC-2026-211",name:"Boeing Helicopters – Fuel Cap",company:"Boeing Helicopters",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"3",opportunityNumber:"FC-2026-212",name:"Boeing Defense – Fuel Cap",company:"Boeing Defense",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"4",opportunityNumber:"FC-2026-213",name:"Bombardier – Fuel Cap",company:"Bombardier",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"5",opportunityNumber:"FC-2026-214",name:"Lockheed – Fuel Cap",company:"Lockheed",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"6",opportunityNumber:"FC-2026-219",name:"Mach Industries – Fuel Cap",company:"Mach Industries",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"7",opportunityNumber:"FC-2026-202",name:"Cirrus – Fuel Cap",company:"Cirrus",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Chris Yue"},
  {id:"8",opportunityNumber:"051326 Columbia",name:"Columbia Helicopter Fuel Shut Off Valve",company:"Columbia Helicopter",aircraft:"unknown",stage:"Initial Sales Phase",owner:"Mike Maddox",probability:0,value:0,closeDate:"Dec 15, 2026",isFuelCap:false},
  {id:"9",opportunityNumber:"FC-2026-201",name:"Parker – Fuel Cap",company:"Parker",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"James Torres"},
  {id:"10",opportunityNumber:"FC-2026-204",name:"Stratos – Fuel Cap",company:"Stratos",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Carsten Sundin"},
  {id:"11",opportunityNumber:"FC-2026-217",name:"Swarm – Fuel Cap",company:"Swarm",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Ladeja Robinson"},
  {id:"12",opportunityNumber:"FC-2026-208",name:"Textron – Fuel Cap",company:"Textron",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Mark Reeves"},
  {id:"13",opportunityNumber:"FC-2026-215",name:"General Atomics – Fuel Cap",company:"General Atomics",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:535000,closeDate:"",isFuelCap:true,poc:"John Tran"},
  {id:"14",opportunityNumber:"FC-2026-222",name:"De Havilland – Fuel Cap",company:"De Havilland",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"15",opportunityNumber:"FC-2026-223",name:"DLA – Fuel Cap",company:"DLA",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"16",opportunityNumber:"FC-2026-224",name:"Kodiak – Fuel Cap",company:"Kodiak",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"17",opportunityNumber:"051426Textron",name:"Textron Defense Fuel Cap",company:"Textron",aircraft:"T6",stage:"Initial Sales Phase",owner:"Bill Marshall",probability:33,value:25000,closeDate:"Dec 15, 2026",isFuelCap:false},
  {id:"18",opportunityNumber:"FC-2026-227",name:"Sikorsky – Fuel Cap",company:"Sikorsky",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"19",opportunityNumber:"FC-2026-228",name:"Embraer – Fuel Cap",company:"Embraer",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"20",opportunityNumber:"FC-2026-229",name:"Nextant Aerospace – Fuel Cap",company:"Nextant Aerospace",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"21",opportunityNumber:"FC-2026-231",name:"Boom Supersonic – Fuel Cap",company:"Boom Supersonic",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"22",opportunityNumber:"FC-2026-233",name:"Spike Aerospace – Fuel Cap",company:"Spike Aerospace",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"23",opportunityNumber:"FC-2026-234",name:"Pacific Aerospace / N2A – Fuel Cap",company:"Pacific Aerospace",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"24",opportunityNumber:"FC-2026-235",name:"CubCrafters – Fuel Cap",company:"CubCrafters",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"25",opportunityNumber:"FC-2026-237",name:"Mooney – Fuel Cap",company:"Mooney",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"26",opportunityNumber:"FC-2026-238",name:"Game Aerospace – Fuel Cap",company:"Game Aerospace",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true},
  {id:"27",opportunityNumber:"FC-2026-232",name:"JetZero – Fuel Cap",company:"JetZero",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Socrates"},
  {id:"28",opportunityNumber:"FC-2026-241",name:"Otto – Fuel Cap",company:"Otto",aircraft:"Phantom 3500",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:84530,closeDate:"Mar 21, 2027",isFuelCap:true},
  {id:"29",opportunityNumber:"FC-2026-226",name:"Robinson Helicopters – Fuel Cap",company:"Robinson Helicopters",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Felise Sarmiento"},
  {id:"30",opportunityNumber:"FC-2026-230",name:"Syberjet – Fuel Cap",company:"Syberjet",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Pamela Elizondo"},
  {id:"31",opportunityNumber:"FC-2026-225",name:"Northrop Grumman – Fuel Cap",company:"Northrop Grumman",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Omar Sevilla"},
  {id:"32",opportunityNumber:"FC-2026-206",name:"HondaJet – Fuel Cap",company:"HondaJet",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Ayaz Aziz"},
  {id:"33",opportunityNumber:"",name:"Drain Valve",company:"Boeing Phantom Works",aircraft:"NA",stage:"Qualification",owner:"Customer",probability:90,value:10000,closeDate:"Aug 15, 2026",isFuelCap:false,poc:"Dr. Robert Chen"},
  {id:"34",opportunityNumber:"",name:"Parker Fuel Cap UH-60",company:"Parker",aircraft:"UH-60",stage:"Engineering Analysis",owner:"Keith Fultz",probability:0,value:489500,closeDate:"Dec 15, 2026",isFuelCap:false,poc:"James Torres"},
  {id:"35",opportunityNumber:"051526Textron",name:"Textron Defense Fuel Valve",company:"Textron",aircraft:"T6",stage:"Initial Sales Phase",owner:"Bill Marshall",probability:0,value:0,closeDate:"Dec 15, 2026",isFuelCap:false},
  {id:"36",opportunityNumber:"",name:"Fuel Valves",company:"HondaJet",aircraft:"Echelon",stage:"New Opportunity",owner:"Customer",probability:50,value:10000,closeDate:"Sep 15, 2026",isFuelCap:false,poc:"Ayaz Aziz"},
  {id:"37",opportunityNumber:"",name:"Fuel Caps and Drain Valves",company:"Electra Aero",aircraft:"EL9",stage:"Engineering Analysis",owner:"Mike Murphy",probability:50,value:632000,closeDate:"Dec 15, 2026",isFuelCap:false,poc:"John Mackie"},
  {id:"38",opportunityNumber:"",name:"Fire Suppression Valve",company:"HondaJet",aircraft:"Echelon",stage:"Closed-Won",owner:"Customer",probability:100,value:10000,closeDate:"Aug 15, 2026",isFuelCap:false,poc:"Kenji Yamamoto"},
  {id:"39",opportunityNumber:"",name:"Parker Fuel Cap RJ100",company:"Parker",aircraft:"RJ100",stage:"Engineering Analysis",owner:"Keith Fultz",probability:0,value:328000,closeDate:"Dec 15, 2026",isFuelCap:false,poc:"James Torres"},
  {id:"40",opportunityNumber:"",name:"Hermeus Fuel Caps",company:"Hermeus",aircraft:"spaceship",stage:"Engineering Analysis",owner:"Mike Murphy",probability:20,value:100000,closeDate:"Dec 15, 2026",isFuelCap:false,poc:"Dr. Skyler Shuford"},
  {id:"41",opportunityNumber:"FC-2026-210",name:"Boeing – Fuel Cap",company:"Boeing",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:25,value:0,closeDate:"",isFuelCap:true,poc:"Jessica Hopfer"},
  {id:"42",opportunityNumber:"OPP-2026-001",name:"Anduril – Fuel Cap",company:"Anduril",aircraft:"Fury",stage:"Initial Sales Phase",owner:"Customer",probability:50,value:1893900,closeDate:"Mar 30, 2027",isFuelCap:true,notes:"7/1/26 pitch AVI fuel caps at upcoming meeting"},
  {id:"43",opportunityNumber:"050526 BAI",name:"ShinMaywa US-2 Check Valves",company:"ShinMaywa via BAI USA",aircraft:"US-2 S&R",stage:"Engineering Phase",owner:"Mike Murphy",probability:0,value:0,closeDate:"Dec 15, 2026",isFuelCap:false,poc:"Tom Dolan"},
  {id:"44",opportunityNumber:"043026 Shield AI",name:"Shield AI XBAT Valves",company:"Shield AI",aircraft:"XBAT",stage:"New Opportunity",owner:"Bill Marshall",probability:10,value:0,closeDate:"Dec 15, 2026",isFuelCap:false,notes:"6/16/26 pivoting to alternate applications"},
  {id:"45",opportunityNumber:"",name:"Drain Valve (Fury)",company:"Anduril",aircraft:"Fury",stage:"Engineering Phase",owner:"Customer",probability:50,value:1380000,closeDate:"Dec 15, 2026",isFuelCap:false,poc:"Jon Smirles"},
  {id:"46",opportunityNumber:"FC-2026-203",name:"Epic – Fuel Cap",company:"Epic",aircraft:"TBD",stage:"Sustainment Phase",owner:"Customer",probability:95,value:154080,closeDate:"",isFuelCap:true},
  {id:"47",opportunityNumber:"051926 Swarm Aero",name:"Swarm Aero VTOL Platform Valves",company:"Swarm Aero",aircraft:"VTOL",stage:"Initial Sales Phase",owner:"Customer",probability:30,value:3262500,closeDate:"Mar 21, 2027",isFuelCap:false,poc:"Ladeja Robinson",notes:"6/22/26 submitted COTS proposal"},
  {id:"48",opportunityNumber:"FC-2026-207",name:"GulfStream – Fuel Cap",company:"GulfStream",aircraft:"TBD",stage:"Initial Sales Phase",owner:"Customer",probability:10,value:856000,closeDate:"",isFuelCap:true,poc:"Jeff Inmon"},
  {id:"49",opportunityNumber:"",name:"Fuel Caps and Drain Valves",company:"General Atomics",aircraft:"MQ-9",stage:"Closed-Won",owner:"Mike Murphy",probability:100,value:2700000,closeDate:"Aug 15, 2026",isFuelCap:false},
  {id:"50",opportunityNumber:"",name:"Shut-off Ball Valve",company:"Robinson",aircraft:"R88",stage:"Engineering Phase",owner:"Mike Maddox",probability:50,value:300000,closeDate:"Aug 15, 2026",isFuelCap:false,poc:"Frank Robinson Jr.",notes:"Need ECR pricing for new designs"},
  {id:"51",opportunityNumber:"",name:"Drain, Ball and Check Valves",company:"Game Aerospace",aircraft:"GB2",stage:"Engineering Phase",owner:"Customer",probability:50,value:222500,closeDate:"Dec 15, 2026",isFuelCap:false,poc:"Miles Morgan"},
  {id:"52",opportunityNumber:"052726Epic",name:"EPIC E1000 EX Valves",company:"EPIC",aircraft:"E1000 EX",stage:"Engineering Phase",owner:"Bill Marshall",probability:0,value:0,closeDate:"Aug 15, 2027",isFuelCap:false,poc:"Will Lovelace",notes:"6/17/26 No Quote"},
  {id:"53",opportunityNumber:"",name:"Kratos CCA",company:"Kratos",aircraft:"CCA",stage:"Engineering Phase",owner:"Customer",probability:30,value:950000,closeDate:"Dec 15, 2026",isFuelCap:false,poc:"Chris Potts",notes:"6/19/26 provided COTS solution"},
];
