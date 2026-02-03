import { StaticImageData } from "next/image";

// Import all bus partner images
import pahalaKencana from "@/assets/images/bus-partner/pahala-kencana.jpeg";
import lorena from "@/assets/images/bus-partner/lorena.jpeg";
import damri from "@/assets/images/bus-partner/damri.jpeg";
import primaJasa from "@/assets/images/bus-partner/prima-jasa.jpeg";
import agraMas from "@/assets/images/bus-partner/agra-mas.jpeg";
import als from "@/assets/images/bus-partner/als.jpeg";
import sempatiStar from "@/assets/images/bus-partner/sempati-star.jpeg";
import gunungHarta from "@/assets/images/bus-partner/gunung-harta.jpeg";
import gunungHartaSolution from "@/assets/images/bus-partner/gunung-harta-solution.jpeg";
import kramatDjati from "@/assets/images/bus-partner/kramat-djati.jpeg";
import sinarJayaGroup from "@/assets/images/bus-partner/sinar-jaya-group.jpeg";
import lithaCo from "@/assets/images/bus-partner/litha-co.jpeg";
import agungMulia from "@/assets/images/bus-partner/agung-mulia.jpeg";
import yessoe from "@/assets/images/bus-partner/yessoe.jpeg";
import bejeu from "@/assets/images/bus-partner/bejeu.jpeg";
import nusantara from "@/assets/images/bus-partner/nusantara.jpeg";
import efisiensi from "@/assets/images/bus-partner/efisiensi.jpeg";
import wisataKomodo from "@/assets/images/bus-partner/wisata-komodo.jpeg";
import restuMulya from "@/assets/images/bus-partner/restu-mulya.jpeg";
import ekaMira from "@/assets/images/bus-partner/eka-mira.jpeg";
import sugengRahayu from "@/assets/images/bus-partner/sugeng-rahayu.jpeg";
import putraPelangi from "@/assets/images/bus-partner/putra-pelangi.jpeg";
import sumberAlam from "@/assets/images/bus-partner/sumber-alam.jpeg";
import santoso from "@/assets/images/bus-partner/santoso.jpeg";
import safariDharma from "@/assets/images/bus-partner/safari-dharma.jpeg";
import mulyoIndah from "@/assets/images/bus-partner/mulyo-indah.jpeg";
import sedyaMulya from "@/assets/images/bus-partner/sedya-mulya.jpeg";
import gajahMuliaSejahtera from "@/assets/images/bus-partner/gajah-mulia-sejahtera.jpeg";
import gajahMungkur from "@/assets/images/bus-partner/gajah-mungkur.jpeg";
import garudaMas from "@/assets/images/bus-partner/garuda-mas.jpeg";
import tiaraMas from "@/assets/images/bus-partner/tiara-mas.jpeg";
import putraRafflesia from "@/assets/images/bus-partner/putra-rafflesia.jpeg";
import whiteHorse from "@/assets/images/bus-partner/white-horse-group.jpeg";
import putraRemaja from "@/assets/images/bus-partner/putra-remaja.jpeg";
import suryaBali from "@/assets/images/bus-partner/surya-bali.jpeg";
import yoandaPrima from "@/assets/images/bus-partner/yoanda-prima.jpeg";
import mtrans from "@/assets/images/bus-partner/mtrans.jpeg";
import midas from "@/assets/images/bus-partner/midas.jpeg";
import armadaJayaPerkasa from "@/assets/images/bus-partner/armada-jaya-perkasa.jpeg";
import bandungExpress from "@/assets/images/bus-partner/bandung-express.jpeg";
import estuBest from "@/assets/images/bus-partner/estu-best.jpeg";
import malangIndah from "@/assets/images/bus-partner/malang-indah.jpeg";
import sabarIndah from "@/assets/images/bus-partner/sabar-indah.jpeg";
import sidoRukun from "@/assets/images/bus-partner/sido-rukun.jpeg";
import aryaPrima from "@/assets/images/bus-partner/arya-prima.png";
import epaStar from "@/assets/images/bus-partner/epa-star.jpeg";
import sindoro from "@/assets/images/bus-partner/sindoro.jpeg";
import zentrum from "@/assets/images/bus-partner/zentrum.jpeg";
import putraKju from "@/assets/images/bus-partner/putra-kju.jpeg";
import menggala from "@/assets/images/bus-partner/menggala.jpeg";
import puspaJaya from "@/assets/images/bus-partner/puspa-jaya.jpeg";
import rejekiBaru from "@/assets/images/bus-partner/rejeki-baru.jpeg";
import ans from "@/assets/images/bus-partner/ans.jpeg";
import diengIndah from "@/assets/images/bus-partner/dieng-indah.jpeg";
import doaIbu from "@/assets/images/bus-partner/doa-ibu.jpeg";
import ezri from "@/assets/images/bus-partner/ezri.jpeg";
import kapGroup from "@/assets/images/bus-partner/kap-group.jpeg";
import mgi from "@/assets/images/bus-partner/mgi.jpeg";
import titianMas from "@/assets/images/bus-partner/titian-mas.jpeg";
import rapi from "@/assets/images/bus-partner/rapi.jpeg";
import puteraMulya from "@/assets/images/bus-partner/putera-mulya.jpeg";
import jogloSemar from "@/assets/images/bus-partner/joglo-semar.jpeg";
import npm from "@/assets/images/bus-partner/npm.jpeg";
import harapanIndah from "@/assets/images/bus-partner/harapan-indah.jpeg";

export interface BusPartner {
  id: string;
  name: string;
  logo: StaticImageData;
}

export const BUS_PARTNERS: BusPartner[] = [
  // Row 1
  { id: "1", name: "PAHALA KENCANA", logo: pahalaKencana },
  { id: "2", name: "LORENA", logo: lorena },
  { id: "3", name: "DAMRI", logo: damri },
  { id: "4", name: "PRIMAJASA", logo: primaJasa },
  { id: "5", name: "AGRA MAS", logo: agraMas },
  // Row 2
  { id: "6", name: "A.L.S", logo: als },
  { id: "7", name: "SEMPATI STAR", logo: sempatiStar },
  { id: "8", name: "GUNUNG HARTA", logo: gunungHarta },
  { id: "9", name: "GUNUNG HARTA SOLUTIONS", logo: gunungHartaSolution },
  { id: "10", name: "KRAMAT DJATI", logo: kramatDjati },
  // Row 3
  { id: "11", name: "SINAR JAYA GROUP", logo: sinarJayaGroup },
  { id: "12", name: "LITHA & CO", logo: lithaCo },
  { id: "13", name: "AGUNG MULIA", logo: agungMulia },
  { id: "14", name: "YESSOE", logo: yessoe },
  { id: "15", name: "BEJEU", logo: bejeu },
  // Row 4
  { id: "16", name: "NUSANTARA", logo: nusantara },
  { id: "17", name: "EFISIENSI", logo: efisiensi },
  { id: "18", name: "WISATA KOMODO", logo: wisataKomodo },
  { id: "19", name: "RESTU MULYA", logo: restuMulya },
  { id: "20", name: "EKA MIRA", logo: ekaMira },
  // Row 5
  { id: "21", name: "SUGENG RAHAYU", logo: sugengRahayu },
  { id: "22", name: "PUTRA PELANGI", logo: putraPelangi },
  { id: "23", name: "SUMBER ALAM", logo: sumberAlam },
  { id: "24", name: "SANTOSO", logo: santoso },
  { id: "25", name: "SAFARI DHARMA RAYA", logo: safariDharma },
  // Row 6
  { id: "26", name: "MULYO INDAH", logo: mulyoIndah },
  { id: "27", name: "SEDYA MULYA", logo: sedyaMulya },
  { id: "28", name: "GAJAH MULIA SEJAHTERA", logo: gajahMuliaSejahtera },
  { id: "29", name: "GAJAH MUNGKUR", logo: gajahMungkur },
  { id: "30", name: "GARUDA MAS", logo: garudaMas },
  // Row 7
  { id: "31", name: "TIARA MAS", logo: tiaraMas },
  { id: "32", name: "PUTRA RAFFLESIA", logo: putraRafflesia },
  { id: "33", name: "WHITE HORSE GROUP", logo: whiteHorse },
  { id: "34", name: "PUTRA REMAJA", logo: putraRemaja },
  { id: "35", name: "SURYA BALI", logo: suryaBali },
  // Row 8
  { id: "36", name: "YOANDA PRIMA", logo: yoandaPrima },
  { id: "37", name: "MTRANS", logo: mtrans },
  { id: "38", name: "MIDAS", logo: midas },
  { id: "39", name: "ARMADA JAYA PERKASA", logo: armadaJayaPerkasa },
  { id: "40", name: "BANDUNG EXPRESS", logo: bandungExpress },
  // Row 9
  { id: "41", name: "ESTU BEST", logo: estuBest },
  { id: "42", name: "MALANG INDAH", logo: malangIndah },
  { id: "43", name: "SABAR INDAH", logo: sabarIndah },
  { id: "44", name: "SIDO RUKUN", logo: sidoRukun },
  { id: "45", name: "ARYA PRIMA", logo: aryaPrima },
  // Row 10
  { id: "46", name: "EPA STAR", logo: epaStar },
  { id: "47", name: "SINDORO", logo: sindoro },
  { id: "48", name: "ZENTRUM", logo: zentrum },
  { id: "49", name: "PUTRA KJU", logo: putraKju },
  { id: "50", name: "MENGGALA", logo: menggala },
  // Row 11
  { id: "51", name: "PUSPA JAYA", logo: puspaJaya },
  { id: "52", name: "REJEKI BARU", logo: rejekiBaru },
  { id: "53", name: "ANS", logo: ans },
  { id: "54", name: "DIENG INDAH", logo: diengIndah },
  { id: "55", name: "DOA IBU", logo: doaIbu },
  // Row 12
  { id: "56", name: "EZRI", logo: ezri },
  { id: "57", name: "KAP GROUP", logo: kapGroup },
  { id: "58", name: "MGI", logo: mgi },
  { id: "59", name: "TITIAN MAS", logo: titianMas },
  { id: "60", name: "RAPI", logo: rapi },
  // Row 13
  { id: "61", name: "PUTERA MULYA", logo: puteraMulya },
  { id: "62", name: "JOGLO SEMAR", logo: jogloSemar },
  { id: "63", name: "NPM", logo: npm },
  { id: "64", name: "HARAPAN INDAH", logo: harapanIndah },
];
