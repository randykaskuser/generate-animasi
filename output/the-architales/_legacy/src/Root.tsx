import React from "react";
import { Composition } from "remotion";
import {
  BendunganAswanExplainer,
  DURATION_IN_FRAMES as ASWAN_DURATION,
  VIDEO_FPS as ASWAN_FPS,
  VIDEO_WIDTH as ASWAN_WIDTH,
  VIDEO_HEIGHT as ASWAN_HEIGHT,
} from "./BendunganAswanExplainer";
import {
  BendunganHooverExplainer,
  DURATION_IN_FRAMES as HOOVER_DURATION,
  VIDEO_FPS as HOOVER_FPS,
  VIDEO_WIDTH as HOOVER_WIDTH,
  VIDEO_HEIGHT as HOOVER_HEIGHT,
} from "./BendunganHooverExplainer";
import {
  BentengBelgicaExplainer,
  DURATION_IN_FRAMES as BELGICA_DURATION,
  VIDEO_FPS as BELGICA_FPS,
  VIDEO_WIDTH as BELGICA_WIDTH,
  VIDEO_HEIGHT as BELGICA_HEIGHT,
} from "./BentengBelgicaExplainer";
import {
  BentengButonExplainer,
  DURATION_IN_FRAMES as BUTON_DURATION,
  VIDEO_FPS as BUTON_FPS,
  VIDEO_WIDTH as BUTON_WIDTH,
  VIDEO_HEIGHT as BUTON_HEIGHT,
} from "./BentengButonExplainer";
import {
  BentengMarlboroughExplainer,
  DURATION_IN_FRAMES as MARLBOROUGH_DURATION,
  VIDEO_FPS as MARLBOROUGH_FPS,
  VIDEO_WIDTH as MARLBOROUGH_WIDTH,
  VIDEO_HEIGHT as MARLBOROUGH_HEIGHT,
} from "./BentengMarlboroughExplainer";
import {
  BentengVanDerWijckExplainer,
  DURATION_IN_FRAMES as BENTENG_VDW_DURATION,
  VIDEO_FPS as BENTENG_VDW_FPS,
  VIDEO_WIDTH as BENTENG_VDW_WIDTH,
  VIDEO_HEIGHT as BENTENG_VDW_HEIGHT,
} from "./BentengVanDerWijckExplainer";
import {
  BurjAlArabExplainer,
  DURATION_IN_FRAMES as BURJ_ARAB_DURATION,
  VIDEO_FPS as BURJ_ARAB_FPS,
  VIDEO_WIDTH as BURJ_ARAB_WIDTH,
  VIDEO_HEIGHT as BURJ_ARAB_HEIGHT,
} from "./BurjAlArabExplainer";
import {
  BurjKhalifaExplainer,
  DURATION_IN_FRAMES as BURJ_KHALIFA_DURATION,
  VIDEO_FPS as BURJ_KHALIFA_FPS,
  VIDEO_WIDTH as BURJ_KHALIFA_WIDTH,
  VIDEO_HEIGHT as BURJ_KHALIFA_HEIGHT,
} from "./BurjKhalifaExplainer";
import { CandiBajangRatuExplainer, DURATION_IN_FRAMES as BAJANG_RATU_DURATION } from "./CandiBajangRatuExplainer";
import {
  CandiBorobudurExplainer,
  DURATION_IN_FRAMES as BOROBUDUR_DURATION,
  VIDEO_FPS as BOROBUDUR_FPS,
  VIDEO_WIDTH as BOROBUDUR_WIDTH,
  VIDEO_HEIGHT as BOROBUDUR_HEIGHT,
} from "./CandiBorobudurExplainer";
import {
  CandiMuaroJambiExplainer,
  DURATION_IN_FRAMES as MUARO_JAMBI_DURATION,
  VIDEO_FPS as MUARO_JAMBI_FPS,
  VIDEO_WIDTH as MUARO_JAMBI_WIDTH,
  VIDEO_HEIGHT as MUARO_JAMBI_HEIGHT,
} from "./CandiMuaroJambiExplainer";
import { CandiPlaosanExplainer, DURATION_IN_FRAMES as PLAOSAN_DURATION } from "./CandiPlaosanExplainer";
import {
  CandiPrambananExplainer,
  DURATION_IN_FRAMES as PRAMBANAN_DURATION,
  VIDEO_FPS as PRAMBANAN_FPS,
  VIDEO_WIDTH as PRAMBANAN_WIDTH,
  VIDEO_HEIGHT as PRAMBANAN_HEIGHT,
} from "./CandiPrambananExplainer";
import {
  CandiSewuExplainer,
  DURATION_IN_FRAMES as CANDI_SEWU_DURATION,
  VIDEO_FPS as CANDI_SEWU_FPS,
  VIDEO_WIDTH as CANDI_SEWU_WIDTH,
  VIDEO_HEIGHT as CANDI_SEWU_HEIGHT,
} from "./CandiSewuExplainer";
import {
  CetbangMajapahitExplainer,
  DURATION_IN_FRAMES as CETBANG_DURATION,
  VIDEO_FPS as CETBANG_FPS,
  VIDEO_WIDTH as CETBANG_WIDTH,
  VIDEO_HEIGHT as CETBANG_HEIGHT,
} from "./CetbangMajapahitExplainer";
import { ChichenItzaExplainer, DURATION_IN_FRAMES as CHICHEN_ITZA_DURATION } from "./ChichenItzaExplainer";
import {
  ColosseumExplainer,
  DURATION_IN_FRAMES as COLOSSEUM_DURATION,
  VIDEO_FPS as COLOSSEUM_FPS,
  VIDEO_WIDTH as COLOSSEUM_WIDTH,
  VIDEO_HEIGHT as COLOSSEUM_HEIGHT,
} from "./ColosseumExplainer";
import {
  EmpireStateBuildingExplainer,
  DURATION_IN_FRAMES as EMPIRE_STATE_DURATION,
  VIDEO_FPS as EMPIRE_STATE_FPS,
  VIDEO_WIDTH as EMPIRE_STATE_WIDTH,
  VIDEO_HEIGHT as EMPIRE_STATE_HEIGHT,
} from "./EmpireStateBuildingExplainer";
import {
  EngineeringRescuesExplainer,
  DURATION_IN_FRAMES as RESCUES_DURATION,
  VIDEO_FPS as RESCUES_FPS,
  VIDEO_WIDTH as RESCUES_WIDTH,
  VIDEO_HEIGHT as RESCUES_HEIGHT,
} from "./EngineeringRescuesExplainer";
import {
  EurotunnelExplainer,
  DURATION_IN_FRAMES as EUROTUNNEL_DURATION,
  VIDEO_FPS as EUROTUNNEL_FPS,
  VIDEO_WIDTH as EUROTUNNEL_WIDTH,
  VIDEO_HEIGHT as EUROTUNNEL_HEIGHT,
} from "./EurotunnelExplainer";
import { FalkirkWheelExplainer, DURATION_IN_FRAMES as FALKIRK_DURATION } from "./FalkirkWheelExplainer";
import { FortRotterdamExplainer, DURATION_IN_FRAMES as ROTTERDAM_DURATION } from "./FortRotterdamExplainer";
import {
  GedungDprExplainer,
  DURATION_IN_FRAMES as GEDUNG_DPR_DURATION,
  VIDEO_FPS as GEDUNG_DPR_FPS,
  VIDEO_WIDTH as GEDUNG_DPR_WIDTH,
  VIDEO_HEIGHT as GEDUNG_DPR_HEIGHT,
} from "./GedungDprExplainer";
import {
  GedungMerdekaExplainer,
  DURATION_IN_FRAMES as GEDUNG_MERDEKA_DURATION,
  VIDEO_FPS as GEDUNG_MERDEKA_FPS,
  VIDEO_WIDTH as GEDUNG_MERDEKA_WIDTH,
  VIDEO_HEIGHT as GEDUNG_MERDEKA_HEIGHT,
} from "./GedungMerdekaExplainer";
import {
  GedungSateExplainer,
  DURATION_IN_FRAMES as GEDUNG_SATE_DURATION,
  VIDEO_FPS as GEDUNG_SATE_FPS,
  VIDEO_WIDTH as GEDUNG_SATE_WIDTH,
  VIDEO_HEIGHT as GEDUNG_SATE_HEIGHT,
} from "./GedungSateExplainer";
import {
  GotthardBaseTunnelExplainer,
  DURATION_IN_FRAMES as GOTTHARD_DURATION,
  VIDEO_FPS as GOTTHARD_FPS,
  VIDEO_WIDTH as GOTTHARD_WIDTH,
  VIDEO_HEIGHT as GOTTHARD_HEIGHT,
} from "./GotthardBaseTunnelExplainer";
import {
  GuggenheimBilbaoExplainer,
  DURATION_IN_FRAMES as GUGGENHEIM_DURATION,
  VIDEO_FPS as GUGGENHEIM_FPS,
  VIDEO_WIDTH as GUGGENHEIM_WIDTH,
  VIDEO_HEIGHT as GUGGENHEIM_HEIGHT,
} from "./GuggenheimBilbaoExplainer";
import {
  HagiaSophiaExplainer,
  DURATION_IN_FRAMES as HAGIA_DURATION,
  VIDEO_FPS as HAGIA_FPS,
  VIDEO_WIDTH as HAGIA_WIDTH,
  VIDEO_HEIGHT as HAGIA_HEIGHT,
} from "./HagiaSophiaExplainer";
import {
  IstanaMaimunExplainer,
  DURATION_IN_FRAMES as ISTANA_MAIMUN_DURATION,
  VIDEO_FPS as ISTANA_MAIMUN_FPS,
  VIDEO_WIDTH as ISTANA_MAIMUN_WIDTH,
  VIDEO_HEIGHT as ISTANA_MAIMUN_HEIGHT,
} from "./IstanaMaimunExplainer";
import {
  IstanaTampaksiringExplainer,
  DURATION_IN_FRAMES as TAMPAKSIRING_DURATION,
  VIDEO_FPS as TAMPAKSIRING_FPS,
  VIDEO_WIDTH as TAMPAKSIRING_WIDTH,
  VIDEO_HEIGHT as TAMPAKSIRING_HEIGHT,
} from "./IstanaTampaksiringExplainer";
import { ItaipuDamExplainer, DURATION_IN_FRAMES as ITAIPU_DURATION } from "./ItaipuDamExplainer";
import {
  JakartaInternationalStadiumExplainer,
  DURATION_IN_FRAMES as JIS_DURATION,
  VIDEO_FPS as JIS_FPS,
  VIDEO_WIDTH as JIS_WIDTH,
  VIDEO_HEIGHT as JIS_HEIGHT,
} from "./JakartaInternationalStadiumExplainer";
import {
  JatiluhurExplainer,
  DURATION_IN_FRAMES as JATILUHUR_DURATION,
  VIDEO_FPS as JATILUHUR_FPS,
  VIDEO_WIDTH as JATILUHUR_WIDTH,
  VIDEO_HEIGHT as JATILUHUR_HEIGHT,
} from "./JatiluhurExplainer";
import {
  JembatanAmperaExplainer,
  DURATION_IN_FRAMES as AMPERA_DURATION,
  VIDEO_FPS as AMPERA_FPS,
  VIDEO_WIDTH as AMPERA_WIDTH,
  VIDEO_HEIGHT as AMPERA_HEIGHT,
} from "./JembatanAmperaExplainer";
import {
  JembatanBarelangExplainer,
  DURATION_IN_FRAMES as BARELANG_DURATION,
  VIDEO_FPS as BARELANG_FPS,
  VIDEO_WIDTH as BARELANG_WIDTH,
  VIDEO_HEIGHT as BARELANG_HEIGHT,
} from "./JembatanBarelangExplainer";
import {
  JembatanBaritoExplainer,
  DURATION_IN_FRAMES as BARITO_DURATION,
  VIDEO_FPS as BARITO_FPS,
  VIDEO_WIDTH as BARITO_WIDTH,
  VIDEO_HEIGHT as BARITO_HEIGHT,
} from "./JembatanBaritoExplainer";
import {
  JembatanCikubangExplainer,
  DURATION_IN_FRAMES as CIKUBANG_DURATION,
  VIDEO_FPS as CIKUBANG_FPS,
  VIDEO_WIDTH as CIKUBANG_WIDTH,
  VIDEO_HEIGHT as CIKUBANG_HEIGHT,
} from "./JembatanCikubangExplainer";
import {
  JembatanCisomangExplainer,
  DURATION_IN_FRAMES as JEMBATAN_CISOMANG_DURATION,
  VIDEO_FPS as JEMBATAN_CISOMANG_FPS,
  VIDEO_WIDTH as JEMBATAN_CISOMANG_WIDTH,
  VIDEO_HEIGHT as JEMBATAN_CISOMANG_HEIGHT,
} from "./JembatanCisomangExplainer";
import { JembatanKartanegaraExplainer, DURATION_IN_FRAMES as KARTANEGARA_DURATION } from "./JembatanKartanegaraExplainer";
import {
  JembatanKelok9Explainer,
  DURATION_IN_FRAMES as KELOK9_DURATION,
  VIDEO_FPS as KELOK9_FPS,
  VIDEO_WIDTH as KELOK9_WIDTH,
  VIDEO_HEIGHT as KELOK9_HEIGHT,
} from "./JembatanKelok9Explainer";
import {
  JembatanMahakamExplainer,
  DURATION_IN_FRAMES as MAHAKAM_DURATION,
  VIDEO_FPS as MAHAKAM_FPS,
  VIDEO_WIDTH as MAHAKAM_WIDTH,
  VIDEO_HEIGHT as MAHAKAM_HEIGHT,
} from "./JembatanMahakamExplainer";
import {
  JembatanMahkota2Explainer,
  DURATION_IN_FRAMES as MAHKOTA2_DURATION,
  VIDEO_FPS as MAHKOTA2_FPS,
  VIDEO_WIDTH as MAHKOTA2_WIDTH,
  VIDEO_HEIGHT as MAHKOTA2_HEIGHT,
} from "./JembatanMahkota2Explainer";
import {
  JembatanMahuluExplainer,
  DURATION_IN_FRAMES as MAHULU_DURATION,
  VIDEO_FPS as MAHULU_FPS,
  VIDEO_WIDTH as MAHULU_WIDTH,
  VIDEO_HEIGHT as MAHULU_HEIGHT,
} from "./JembatanMahuluExplainer";
import { JembatanPasupatiExplainer } from "./JembatanPasupatiExplainer";
import {
  JembatanRumpiangExplainer,
  DURATION_IN_FRAMES as RUMPIANG_DURATION,
  VIDEO_FPS as RUMPIANG_FPS,
  VIDEO_WIDTH as RUMPIANG_WIDTH,
  VIDEO_HEIGHT as RUMPIANG_HEIGHT,
} from "./JembatanRumpiangExplainer";
import {
  JembatanSiakExplainer,
  DURATION_IN_FRAMES as SIAK_DURATION,
  VIDEO_FPS as SIAK_FPS,
  VIDEO_WIDTH as SIAK_WIDTH,
  VIDEO_HEIGHT as SIAK_HEIGHT,
} from "./JembatanSiakExplainer";
import { JembatanYoutefaExplainer, DURATION_IN_FRAMES as YOUTEFA_DURATION } from "./JembatanYoutefaExplainer";
import {
  KansaiAirportExplainer,
  DURATION_IN_FRAMES as KANSAI_DURATION,
  VIDEO_FPS as KANSAI_FPS,
  VIDEO_WIDTH as KANSAI_WIDTH,
  VIDEO_HEIGHT as KANSAI_HEIGHT,
} from "./KansaiAirportExplainer";
import { KantorPosBandungExplainer, DURATION_IN_FRAMES as KANTOR_POS_DURATION } from "./KantorPosBandungExplainer";
import {
  KatedralJakartaExplainer,
  DURATION_IN_FRAMES as KATEDRAL_JAKARTA_DURATION,
  VIDEO_FPS as KATEDRAL_JAKARTA_FPS,
  VIDEO_WIDTH as KATEDRAL_JAKARTA_WIDTH,
  VIDEO_HEIGHT as KATEDRAL_JAKARTA_HEIGHT,
} from "./KatedralJakartaExplainer";
import {
  KeratonYogyakartaExplainer,
  DURATION_IN_FRAMES as KERATON_YOGYA_DURATION,
  VIDEO_FPS as KERATON_YOGYA_FPS,
  VIDEO_WIDTH as KERATON_YOGYA_WIDTH,
  VIDEO_HEIGHT as KERATON_YOGYA_HEIGHT,
} from "./KeratonYogyakartaExplainer";
import {
  LawangSewuExplainer,
  DURATION_IN_FRAMES as LAWANG_SEWU_DURATION,
  VIDEO_FPS as LAWANG_SEWU_FPS,
  VIDEO_WIDTH as LAWANG_SEWU_WIDTH,
  VIDEO_HEIGHT as LAWANG_SEWU_HEIGHT,
} from "./LawangSewuExplainer";
import {
  MachuPicchuExplainer,
  DURATION_IN_FRAMES as MACHU_PICCHU_DURATION,
  VIDEO_FPS as MACHU_PICCHU_FPS,
  VIDEO_WIDTH as MACHU_PICCHU_WIDTH,
  VIDEO_HEIGHT as MACHU_PICCHU_HEIGHT,
} from "./MachuPicchuExplainer";
import {
  MahakaryaKunoExplainer,
  DURATION_IN_FRAMES as MAHAKARYA_DURATION,
  VIDEO_FPS as MAHAKARYA_FPS,
  VIDEO_WIDTH as MAHAKARYA_WIDTH,
  VIDEO_HEIGHT as MAHAKARYA_HEIGHT,
} from "./MahakaryaKunoExplainer";
import {
  MarinaBaySandsExplainer,
  DURATION_IN_FRAMES as MBS_DURATION,
  VIDEO_FPS as MBS_FPS,
  VIDEO_WIDTH as MBS_WIDTH,
  VIDEO_HEIGHT as MBS_HEIGHT,
} from "./MarinaBaySandsExplainer";
import {
  MasjidAgungDemakExplainer,
  DURATION_IN_FRAMES as DEMAK_DURATION,
  VIDEO_FPS as DEMAK_FPS,
  VIDEO_WIDTH as DEMAK_WIDTH,
  VIDEO_HEIGHT as DEMAK_HEIGHT,
} from "./MasjidAgungDemakExplainer";
import {
  MasjidIstiqlalExplainer,
  DURATION_IN_FRAMES as ISTIQLAL_DURATION,
  VIDEO_FPS as ISTIQLAL_FPS,
  VIDEO_WIDTH as ISTIQLAL_WIDTH,
  VIDEO_HEIGHT as ISTIQLAL_HEIGHT,
} from "./MasjidIstiqlalExplainer";
import {
  MasjidMenaraKudusExplainer,
  DURATION_IN_FRAMES as MENARA_KUDUS_DURATION,
  VIDEO_FPS as MENARA_KUDUS_FPS,
  VIDEO_WIDTH as MENARA_KUDUS_WIDTH,
  VIDEO_HEIGHT as MENARA_KUDUS_HEIGHT,
} from "./MasjidMenaraKudusExplainer";
import {
  MasjidRayaBaiturrahmanExplainer,
  DURATION_IN_FRAMES as BAITURRAHMAN_DURATION,
  VIDEO_FPS as BAITURRAHMAN_FPS,
  VIDEO_WIDTH as BAITURRAHMAN_WIDTH,
  VIDEO_HEIGHT as BAITURRAHMAN_HEIGHT,
} from "./MasjidRayaBaiturrahmanExplainer";
import { MasjidRayaSumbarExplainer, DURATION_IN_FRAMES as MASJID_SUMBAR_DURATION } from "./MasjidRayaSumbarExplainer";
import {
  MenaraPisaExplainer,
  DURATION_IN_FRAMES as PISA_DURATION,
  VIDEO_FPS as PISA_FPS,
  VIDEO_WIDTH as PISA_WIDTH,
  VIDEO_HEIGHT as PISA_HEIGHT,
} from "./MenaraPisaExplainer";
import {
  MillauViaductExplainer,
  DURATION_IN_FRAMES as MILLAU_VIADUCT_DURATION,
  VIDEO_FPS as MILLAU_VIADUCT_FPS,
  VIDEO_WIDTH as MILLAU_VIADUCT_WIDTH,
  VIDEO_HEIGHT as MILLAU_VIADUCT_HEIGHT,
} from "./MillauViaductExplainer";
import {
  MuseumBankIndonesiaExplainer,
  DURATION_IN_FRAMES as MUSEUM_BI_DURATION,
  VIDEO_FPS as MUSEUM_BI_FPS,
  VIDEO_WIDTH as MUSEUM_BI_WIDTH,
  VIDEO_HEIGHT as MUSEUM_BI_HEIGHT,
} from "./MuseumBankIndonesiaExplainer";
import {
  OresundBridgeExplainer,
  DURATION_IN_FRAMES as ORESUND_DURATION,
  VIDEO_FPS as ORESUND_FPS,
  VIDEO_WIDTH as ORESUND_WIDTH,
  VIDEO_HEIGHT as ORESUND_HEIGHT,
} from "./OresundBridgeExplainer";
import {
  PalaceOfWestminsterExplainer,
  DURATION_IN_FRAMES as WESTMINSTER_DURATION,
  VIDEO_FPS as WESTMINSTER_FPS,
  VIDEO_WIDTH as WESTMINSTER_WIDTH,
  VIDEO_HEIGHT as WESTMINSTER_HEIGHT,
} from "./PalaceOfWestminsterExplainer";
import { PalmJumeirahExplainer, DURATION_IN_FRAMES as PALM_DURATION } from "./PalmJumeirahExplainer";
import {
  ParthenonExplainer,
  DURATION_IN_FRAMES as PARTHENON_DURATION,
  VIDEO_FPS as PARTHENON_FPS,
  VIDEO_WIDTH as PARTHENON_WIDTH,
  VIDEO_HEIGHT as PARTHENON_HEIGHT,
} from "./ParthenonExplainer";
import { PetraAlKhaznehExplainer, DURATION_IN_FRAMES as PETRA_DURATION } from "./PetraAlKhaznehExplainer";
import {
  PetronasTwinTowersExplainer,
  DURATION_IN_FRAMES as PETRONAS_DURATION,
  VIDEO_FPS as PETRONAS_FPS,
  VIDEO_WIDTH as PETRONAS_WIDTH,
  VIDEO_HEIGHT as PETRONAS_HEIGHT,
} from "./PetronasTwinTowersExplainer";
import {
  PiramidaAgungGizaExplainer,
  DURATION_IN_FRAMES as GIZA_DURATION,
  VIDEO_FPS as GIZA_FPS,
  VIDEO_WIDTH as GIZA_WIDTH,
  VIDEO_HEIGHT as GIZA_HEIGHT,
} from "./PiramidaAgungGizaExplainer";
import { PontDuGardExplainer, DURATION_IN_FRAMES as PONT_DU_GARD_DURATION } from "./PontDuGardExplainer";
import {
  PuraBesakihExplainer,
  DURATION_IN_FRAMES as BESAKIH_DURATION,
  VIDEO_FPS as BESAKIH_FPS,
  VIDEO_WIDTH as BESAKIH_WIDTH,
  VIDEO_HEIGHT as BESAKIH_HEIGHT,
} from "./PuraBesakihExplainer";
import {
  SagradaFamiliaExplainer,
  DURATION_IN_FRAMES as SAGRADA_DURATION,
  VIDEO_FPS as SAGRADA_FPS,
  VIDEO_WIDTH as SAGRADA_WIDTH,
  VIDEO_HEIGHT as SAGRADA_HEIGHT,
} from "./SagradaFamiliaExplainer";
import {
  SasaksaatExplainer,
  DURATION_IN_FRAMES as SASAKSAAT_DURATION,
  VIDEO_FPS as SASAKSAAT_FPS,
  VIDEO_WIDTH as SASAKSAAT_WIDTH,
  VIDEO_HEIGHT as SASAKSAAT_HEIGHT,
} from "./SasaksaatExplainer";
import { StBasilCathedralExplainer, DURATION_IN_FRAMES as ST_BASIL_DURATION } from "./StBasilCathedralExplainer";
import {
  StasiunBandungExplainer,
  DURATION_IN_FRAMES as STASIUN_BANDUNG_DURATION,
  VIDEO_FPS as STASIUN_BANDUNG_FPS,
  VIDEO_WIDTH as STASIUN_BANDUNG_WIDTH,
  VIDEO_HEIGHT as STASIUN_BANDUNG_HEIGHT,
} from "./StasiunBandungExplainer";
import {
  StasiunGambirExplainer,
  DURATION_IN_FRAMES as STASIUN_GAMBIR_DURATION,
  VIDEO_FPS as STASIUN_GAMBIR_FPS,
  VIDEO_WIDTH as STASIUN_GAMBIR_WIDTH,
  VIDEO_HEIGHT as STASIUN_GAMBIR_HEIGHT,
} from "./StasiunGambirExplainer";
import {
  StasiunTanjungPriokExplainer,
  DURATION_IN_FRAMES as TANJUNG_PRIOK_DURATION,
  VIDEO_FPS as TANJUNG_PRIOK_FPS,
  VIDEO_WIDTH as TANJUNG_PRIOK_WIDTH,
  VIDEO_HEIGHT as TANJUNG_PRIOK_HEIGHT,
} from "./StasiunTanjungPriokExplainer";
import {
  SydneyOperaHouseExplainer,
  DURATION_IN_FRAMES as SYDNEY_OPERA_DURATION,
  VIDEO_FPS as SYDNEY_OPERA_FPS,
  VIDEO_WIDTH as SYDNEY_OPERA_WIDTH,
  VIDEO_HEIGHT as SYDNEY_OPERA_HEIGHT,
} from "./SydneyOperaHouseExplainer";
import {
  Taipei101Explainer,
  DURATION_IN_FRAMES as TAIPEI_DURATION,
  VIDEO_FPS as TAIPEI_FPS,
  VIDEO_WIDTH as TAIPEI_WIDTH,
  VIDEO_HEIGHT as TAIPEI_HEIGHT,
} from "./Taipei101Explainer";
import {
  TajMahalExplainer,
  DURATION_IN_FRAMES as TAJ_MAHAL_DURATION,
  VIDEO_FPS as TAJ_MAHAL_FPS,
  VIDEO_WIDTH as TAJ_MAHAL_WIDTH,
  VIDEO_HEIGHT as TAJ_MAHAL_HEIGHT,
} from "./TajMahalExplainer";
import {
  TamanSariExplainer,
  DURATION_IN_FRAMES as TAMAN_SARI_DURATION,
  VIDEO_FPS as TAMAN_SARI_FPS,
  VIDEO_WIDTH as TAMAN_SARI_WIDTH,
  VIDEO_HEIGHT as TAMAN_SARI_HEIGHT,
} from "./TamanSariExplainer";
import {
  TerusanPanamaExplainer,
  DURATION_IN_FRAMES as PANAMA_DURATION,
  VIDEO_FPS as PANAMA_FPS,
  VIDEO_WIDTH as PANAMA_WIDTH,
  VIDEO_HEIGHT as PANAMA_HEIGHT,
} from "./TerusanPanamaExplainer";
import {
  TerusanSuezExplainer,
  DURATION_IN_FRAMES as TERUSAN_SUEZ_DURATION,
  VIDEO_FPS as TERUSAN_SUEZ_FPS,
  VIDEO_WIDTH as TERUSAN_SUEZ_WIDTH,
  VIDEO_HEIGHT as TERUSAN_SUEZ_HEIGHT,
} from "./TerusanSuezExplainer";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PetraAlKhaznehExplainer"
        component={PetraAlKhaznehExplainer}
        durationInFrames={PETRA_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CandiPlaosanExplainer"
        component={CandiPlaosanExplainer}
        durationInFrames={PLAOSAN_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FalkirkWheelExplainer"
        component={FalkirkWheelExplainer}
        durationInFrames={FALKIRK_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JembatanKartanegaraExplainer"
        component={JembatanKartanegaraExplainer}
        durationInFrames={KARTANEGARA_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChichenItzaExplainer"
        component={ChichenItzaExplainer}
        durationInFrames={CHICHEN_ITZA_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="KantorPosBandungExplainer"
        component={KantorPosBandungExplainer}
        durationInFrames={KANTOR_POS_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ItaipuDamExplainer"
        component={ItaipuDamExplainer}
        durationInFrames={ITAIPU_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FortRotterdamExplainer"
        component={FortRotterdamExplainer}
        durationInFrames={ROTTERDAM_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PontDuGardExplainer"
        component={PontDuGardExplainer}
        durationInFrames={PONT_DU_GARD_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MasjidRayaSumbarExplainer"
        component={MasjidRayaSumbarExplainer}
        durationInFrames={MASJID_SUMBAR_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalmJumeirahExplainer"
        component={PalmJumeirahExplainer}
        durationInFrames={PALM_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JembatanYoutefaExplainer"
        component={JembatanYoutefaExplainer}
        durationInFrames={YOUTEFA_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="StBasilCathedralExplainer"
        component={StBasilCathedralExplainer}
        durationInFrames={ST_BASIL_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CandiBajangRatuExplainer"
        component={CandiBajangRatuExplainer}
        durationInFrames={BAJANG_RATU_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JembatanPasupatiExplainer"
        component={JembatanPasupatiExplainer}
        durationInFrames={2053}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalaceOfWestminsterExplainer"
        component={PalaceOfWestminsterExplainer}
        durationInFrames={WESTMINSTER_DURATION}
        fps={WESTMINSTER_FPS}
        width={WESTMINSTER_WIDTH}
        height={WESTMINSTER_HEIGHT}
      />
      <Composition
        id="CandiMuaroJambiExplainer"
        component={CandiMuaroJambiExplainer}
        durationInFrames={MUARO_JAMBI_DURATION}
        fps={MUARO_JAMBI_FPS}
        width={MUARO_JAMBI_WIDTH}
        height={MUARO_JAMBI_HEIGHT}
      />
      <Composition
        id="PuraBesakihExplainer"
        component={PuraBesakihExplainer}
        durationInFrames={BESAKIH_DURATION}
        fps={BESAKIH_FPS}
        width={BESAKIH_WIDTH}
        height={BESAKIH_HEIGHT}
      />
      <Composition
        id="OresundBridgeExplainer"
        component={OresundBridgeExplainer}
        durationInFrames={ORESUND_DURATION}
        fps={ORESUND_FPS}
        width={ORESUND_WIDTH}
        height={ORESUND_HEIGHT}
      />
      <Composition
        id="MuseumBankIndonesiaExplainer"
        component={MuseumBankIndonesiaExplainer}
        durationInFrames={MUSEUM_BI_DURATION}
        fps={MUSEUM_BI_FPS}
        width={MUSEUM_BI_WIDTH}
        height={MUSEUM_BI_HEIGHT}
      />
      <Composition
        id="KansaiAirportExplainer"
        component={KansaiAirportExplainer}
        durationInFrames={KANSAI_DURATION}
        fps={KANSAI_FPS}
        width={KANSAI_WIDTH}
        height={KANSAI_HEIGHT}
      />
      <Composition
        id="MasjidAgungDemakExplainer"
        component={MasjidAgungDemakExplainer}
        durationInFrames={DEMAK_DURATION}
        fps={DEMAK_FPS}
        width={DEMAK_WIDTH}
        height={DEMAK_HEIGHT}
      />
      <Composition
        id="GuggenheimBilbaoExplainer"
        component={GuggenheimBilbaoExplainer}
        durationInFrames={GUGGENHEIM_DURATION}
        fps={GUGGENHEIM_FPS}
        width={GUGGENHEIM_WIDTH}
        height={GUGGENHEIM_HEIGHT}
      />
      <Composition
        id="JembatanBarelangExplainer"
        component={JembatanBarelangExplainer}
        durationInFrames={BARELANG_DURATION}
        fps={BARELANG_FPS}
        width={BARELANG_WIDTH}
        height={BARELANG_HEIGHT}
      />
      <Composition
        id="IstanaTampaksiringExplainer"
        component={IstanaTampaksiringExplainer}
        durationInFrames={TAMPAKSIRING_DURATION}
        fps={TAMPAKSIRING_FPS}
        width={TAMPAKSIRING_WIDTH}
        height={TAMPAKSIRING_HEIGHT}
      />
      <Composition
        id="GotthardBaseTunnelExplainer"
        component={GotthardBaseTunnelExplainer}
        durationInFrames={GOTTHARD_DURATION}
        fps={GOTTHARD_FPS}
        width={GOTTHARD_WIDTH}
        height={GOTTHARD_HEIGHT}
      />
      <Composition
        id="GedungMerdekaExplainer"
        component={GedungMerdekaExplainer}
        durationInFrames={GEDUNG_MERDEKA_DURATION}
        fps={GEDUNG_MERDEKA_FPS}
        width={GEDUNG_MERDEKA_WIDTH}
        height={GEDUNG_MERDEKA_HEIGHT}
      />
      <Composition
        id="BurjAlArabExplainer"
        component={BurjAlArabExplainer}
        durationInFrames={BURJ_ARAB_DURATION}
        fps={BURJ_ARAB_FPS}
        width={BURJ_ARAB_WIDTH}
        height={BURJ_ARAB_HEIGHT}
      />
      <Composition
        id="JembatanSiakExplainer"
        component={JembatanSiakExplainer}
        durationInFrames={SIAK_DURATION}
        fps={SIAK_FPS}
        width={SIAK_WIDTH}
        height={SIAK_HEIGHT}
      />
      <Composition
        id="MarinaBaySandsExplainer"
        component={MarinaBaySandsExplainer}
        durationInFrames={MBS_DURATION}
        fps={MBS_FPS}
        width={MBS_WIDTH}
        height={MBS_HEIGHT}
      />
      <Composition
        id="MachuPicchuExplainer"
        component={MachuPicchuExplainer}
        durationInFrames={MACHU_PICCHU_DURATION}
        fps={MACHU_PICCHU_FPS}
        width={MACHU_PICCHU_WIDTH}
        height={MACHU_PICCHU_HEIGHT}
      />
      <Composition
        id="KeratonYogyakartaExplainer"
        component={KeratonYogyakartaExplainer}
        durationInFrames={KERATON_YOGYA_DURATION}
        fps={KERATON_YOGYA_FPS}
        width={KERATON_YOGYA_WIDTH}
        height={KERATON_YOGYA_HEIGHT}
      />
      <Composition
        id="SagradaFamiliaExplainer"
        component={SagradaFamiliaExplainer}
        durationInFrames={SAGRADA_DURATION}
        fps={SAGRADA_FPS}
        width={SAGRADA_WIDTH}
        height={SAGRADA_HEIGHT}
      />
      <Composition
        id="JembatanRumpiangExplainer"
        component={JembatanRumpiangExplainer}
        durationInFrames={RUMPIANG_DURATION}
        fps={RUMPIANG_FPS}
        width={RUMPIANG_WIDTH}
        height={RUMPIANG_HEIGHT}
      />
      <Composition
        id="Taipei101Explainer"
        component={Taipei101Explainer}
        durationInFrames={TAIPEI_DURATION}
        fps={TAIPEI_FPS}
        width={TAIPEI_WIDTH}
        height={TAIPEI_HEIGHT}
      />
      <Composition
        id="BentengBelgicaExplainer"
        component={BentengBelgicaExplainer}
        durationInFrames={BELGICA_DURATION}
        fps={BELGICA_FPS}
        width={BELGICA_WIDTH}
        height={BELGICA_HEIGHT}
      />
      <Composition
        id="PiramidaAgungGizaExplainer"
        component={PiramidaAgungGizaExplainer}
        durationInFrames={GIZA_DURATION}
        fps={GIZA_FPS}
        width={GIZA_WIDTH}
        height={GIZA_HEIGHT}
      />
      <Composition
        id="CandiSewuExplainer"
        component={CandiSewuExplainer}
        durationInFrames={CANDI_SEWU_DURATION}
        fps={CANDI_SEWU_FPS}
        width={CANDI_SEWU_WIDTH}
        height={CANDI_SEWU_HEIGHT}
      />
      <Composition
        id="JembatanBaritoExplainer"
        component={JembatanBaritoExplainer}
        durationInFrames={BARITO_DURATION}
        fps={BARITO_FPS}
        width={BARITO_WIDTH}
        height={BARITO_HEIGHT}
      />
      <Composition
        id="HagiaSophiaExplainer"
        component={HagiaSophiaExplainer}
        durationInFrames={HAGIA_DURATION}
        fps={HAGIA_FPS}
        width={HAGIA_WIDTH}
        height={HAGIA_HEIGHT}
      />
      <Composition
        id="MasjidMenaraKudusExplainer"
        component={MasjidMenaraKudusExplainer}
        durationInFrames={MENARA_KUDUS_DURATION}
        fps={MENARA_KUDUS_FPS}
        width={MENARA_KUDUS_WIDTH}
        height={MENARA_KUDUS_HEIGHT}
      />
      <Composition
        id="BendunganHooverExplainer"
        component={BendunganHooverExplainer}
        durationInFrames={HOOVER_DURATION}
        fps={HOOVER_FPS}
        width={HOOVER_WIDTH}
        height={HOOVER_HEIGHT}
      />
      <Composition
        id="TerusanPanamaExplainer"
        component={TerusanPanamaExplainer}
        durationInFrames={PANAMA_DURATION}
        fps={PANAMA_FPS}
        width={PANAMA_WIDTH}
        height={PANAMA_HEIGHT}
      />
      <Composition
        id="JakartaInternationalStadiumExplainer"
        component={JakartaInternationalStadiumExplainer}
        durationInFrames={JIS_DURATION}
        fps={JIS_FPS}
        width={JIS_WIDTH}
        height={JIS_HEIGHT}
      />
      <Composition
        id="JembatanMahuluExplainer"
        component={JembatanMahuluExplainer}
        durationInFrames={MAHULU_DURATION}
        fps={MAHULU_FPS}
        width={MAHULU_WIDTH}
        height={MAHULU_HEIGHT}
      />
      <Composition
        id="JembatanMahkota2Explainer"
        component={JembatanMahkota2Explainer}
        durationInFrames={MAHKOTA2_DURATION}
        fps={MAHKOTA2_FPS}
        width={MAHKOTA2_WIDTH}
        height={MAHKOTA2_HEIGHT}
      />
      <Composition
        id="BentengMarlboroughExplainer"
        component={BentengMarlboroughExplainer}
        durationInFrames={MARLBOROUGH_DURATION}
        fps={MARLBOROUGH_FPS}
        width={MARLBOROUGH_WIDTH}
        height={MARLBOROUGH_HEIGHT}
      />
      <Composition
        id="PetronasTwinTowersExplainer"
        component={PetronasTwinTowersExplainer}
        durationInFrames={PETRONAS_DURATION}
        fps={PETRONAS_FPS}
        width={PETRONAS_WIDTH}
        height={PETRONAS_HEIGHT}
      />
      <Composition
        id="TamanSariExplainer"
        component={TamanSariExplainer}
        durationInFrames={TAMAN_SARI_DURATION}
        fps={TAMAN_SARI_FPS}
        width={TAMAN_SARI_WIDTH}
        height={TAMAN_SARI_HEIGHT}
      />
      <Composition
        id="MillauViaductExplainer"
        component={MillauViaductExplainer}
        durationInFrames={MILLAU_VIADUCT_DURATION}
        fps={MILLAU_VIADUCT_FPS}
        width={MILLAU_VIADUCT_WIDTH}
        height={MILLAU_VIADUCT_HEIGHT}
      />
      <Composition
        id="IstanaMaimunExplainer"
        component={IstanaMaimunExplainer}
        durationInFrames={ISTANA_MAIMUN_DURATION}
        fps={ISTANA_MAIMUN_FPS}
        width={ISTANA_MAIMUN_WIDTH}
        height={ISTANA_MAIMUN_HEIGHT}
      />
      <Composition
        id="EmpireStateBuildingExplainer"
        component={EmpireStateBuildingExplainer}
        durationInFrames={EMPIRE_STATE_DURATION}
        fps={EMPIRE_STATE_FPS}
        width={EMPIRE_STATE_WIDTH}
        height={EMPIRE_STATE_HEIGHT}
      />
      <Composition
        id="JembatanCisomangExplainer"
        component={JembatanCisomangExplainer}
        durationInFrames={JEMBATAN_CISOMANG_DURATION}
        fps={JEMBATAN_CISOMANG_FPS}
        width={JEMBATAN_CISOMANG_WIDTH}
        height={JEMBATAN_CISOMANG_HEIGHT}
      />
      <Composition
        id="TerusanSuezExplainer"
        component={TerusanSuezExplainer}
        durationInFrames={TERUSAN_SUEZ_DURATION}
        fps={TERUSAN_SUEZ_FPS}
        width={TERUSAN_SUEZ_WIDTH}
        height={TERUSAN_SUEZ_HEIGHT}
      />
      <Composition
        id="KatedralJakartaExplainer"
        component={KatedralJakartaExplainer}
        durationInFrames={KATEDRAL_JAKARTA_DURATION}
        fps={KATEDRAL_JAKARTA_FPS}
        width={KATEDRAL_JAKARTA_WIDTH}
        height={KATEDRAL_JAKARTA_HEIGHT}
      />
      <Composition
        id="StasiunBandungExplainer"
        component={StasiunBandungExplainer}
        durationInFrames={STASIUN_BANDUNG_DURATION}
        fps={STASIUN_BANDUNG_FPS}
        width={STASIUN_BANDUNG_WIDTH}
        height={STASIUN_BANDUNG_HEIGHT}
      />
      <Composition
        id="ParthenonExplainer"
        component={ParthenonExplainer}
        durationInFrames={PARTHENON_DURATION}
        fps={PARTHENON_FPS}
        width={PARTHENON_WIDTH}
        height={PARTHENON_HEIGHT}
      />
      <Composition
        id="MasjidRayaBaiturrahmanExplainer"
        component={MasjidRayaBaiturrahmanExplainer}
        durationInFrames={BAITURRAHMAN_DURATION}
        fps={BAITURRAHMAN_FPS}
        width={BAITURRAHMAN_WIDTH}
        height={BAITURRAHMAN_HEIGHT}
      />
      <Composition
        id="CandiPrambananExplainer"
        component={CandiPrambananExplainer}
        durationInFrames={PRAMBANAN_DURATION}
        fps={PRAMBANAN_FPS}
        width={PRAMBANAN_WIDTH}
        height={PRAMBANAN_HEIGHT}
      />
      <Composition
        id="BentengVanDerWijckExplainer"
        component={BentengVanDerWijckExplainer}
        durationInFrames={BENTENG_VDW_DURATION}
        fps={BENTENG_VDW_FPS}
        width={BENTENG_VDW_WIDTH}
        height={BENTENG_VDW_HEIGHT}
      />
      <Composition
        id="BendunganAswanExplainer"
        component={BendunganAswanExplainer}
        durationInFrames={ASWAN_DURATION}
        fps={ASWAN_FPS}
        width={ASWAN_WIDTH}
        height={ASWAN_HEIGHT}
      />
      <Composition
        id="JembatanKelok9Explainer"
        component={JembatanKelok9Explainer}
        durationInFrames={KELOK9_DURATION}
        fps={KELOK9_FPS}
        width={KELOK9_WIDTH}
        height={KELOK9_HEIGHT}
      />
      <Composition
        id="TajMahalExplainer"
        component={TajMahalExplainer}
        durationInFrames={TAJ_MAHAL_DURATION}
        fps={TAJ_MAHAL_FPS}
        width={TAJ_MAHAL_WIDTH}
        height={TAJ_MAHAL_HEIGHT}
      />
      <Composition
        id="JembatanMahakamExplainer"
        component={JembatanMahakamExplainer}
        durationInFrames={MAHAKAM_DURATION}
        fps={MAHAKAM_FPS}
        width={MAHAKAM_WIDTH}
        height={MAHAKAM_HEIGHT}
      />
      <Composition
        id="StasiunTanjungPriokExplainer"
        component={StasiunTanjungPriokExplainer}
        durationInFrames={TANJUNG_PRIOK_DURATION}
        fps={TANJUNG_PRIOK_FPS}
        width={TANJUNG_PRIOK_WIDTH}
        height={TANJUNG_PRIOK_HEIGHT}
      />
      <Composition
        id="SydneyOperaHouseExplainer"
        component={SydneyOperaHouseExplainer}
        durationInFrames={SYDNEY_OPERA_DURATION}
        fps={SYDNEY_OPERA_FPS}
        width={SYDNEY_OPERA_WIDTH}
        height={SYDNEY_OPERA_HEIGHT}
      />
      <Composition
        id="JembatanAmperaExplainer"
        component={JembatanAmperaExplainer}
        durationInFrames={AMPERA_DURATION}
        fps={AMPERA_FPS}
        width={AMPERA_WIDTH}
        height={AMPERA_HEIGHT}
      />
      <Composition
        id="StasiunGambirExplainer"
        component={StasiunGambirExplainer}
        durationInFrames={STASIUN_GAMBIR_DURATION}
        fps={STASIUN_GAMBIR_FPS}
        width={STASIUN_GAMBIR_WIDTH}
        height={STASIUN_GAMBIR_HEIGHT}
      />
      <Composition
        id="BurjKhalifaExplainer"
        component={BurjKhalifaExplainer}
        durationInFrames={BURJ_KHALIFA_DURATION}
        fps={BURJ_KHALIFA_FPS}
        width={BURJ_KHALIFA_WIDTH}
        height={BURJ_KHALIFA_HEIGHT}
      />
      <Composition
        id="GedungDprExplainer"
        component={GedungDprExplainer}
        durationInFrames={GEDUNG_DPR_DURATION}
        fps={GEDUNG_DPR_FPS}
        width={GEDUNG_DPR_WIDTH}
        height={GEDUNG_DPR_HEIGHT}
      />
      <Composition
        id="GedungSateExplainer"
        component={GedungSateExplainer}
        durationInFrames={GEDUNG_SATE_DURATION}
        fps={GEDUNG_SATE_FPS}
        width={GEDUNG_SATE_WIDTH}
        height={GEDUNG_SATE_HEIGHT}
      />
      <Composition
        id="ColosseumExplainer"
        component={ColosseumExplainer}
        durationInFrames={COLOSSEUM_DURATION}
        fps={COLOSSEUM_FPS}
        width={COLOSSEUM_WIDTH}
        height={COLOSSEUM_HEIGHT}
      />
      <Composition
        id="JembatanCikubangExplainer"
        component={JembatanCikubangExplainer}
        durationInFrames={CIKUBANG_DURATION}
        fps={CIKUBANG_FPS}
        width={CIKUBANG_WIDTH}
        height={CIKUBANG_HEIGHT}
      />
      <Composition
        id="LawangSewuExplainer"
        component={LawangSewuExplainer}
        durationInFrames={LAWANG_SEWU_DURATION}
        fps={LAWANG_SEWU_FPS}
        width={LAWANG_SEWU_WIDTH}
        height={LAWANG_SEWU_HEIGHT}
      />
      <Composition
        id="EurotunnelExplainer"
        component={EurotunnelExplainer}
        durationInFrames={EUROTUNNEL_DURATION}
        fps={EUROTUNNEL_FPS}
        width={EUROTUNNEL_WIDTH}
        height={EUROTUNNEL_HEIGHT}
      />
      <Composition
        id="JatiluhurExplainer"
        component={JatiluhurExplainer}
        durationInFrames={JATILUHUR_DURATION}
        fps={JATILUHUR_FPS}
        width={JATILUHUR_WIDTH}
        height={JATILUHUR_HEIGHT}
      />
      <Composition
        id="SasaksaatExplainer"
        component={SasaksaatExplainer}
        durationInFrames={SASAKSAAT_DURATION}
        fps={SASAKSAAT_FPS}
        width={SASAKSAAT_WIDTH}
        height={SASAKSAAT_HEIGHT}
      />
      <Composition
        id="EngineeringRescuesExplainer"
        component={EngineeringRescuesExplainer}
        durationInFrames={RESCUES_DURATION}
        fps={RESCUES_FPS}
        width={RESCUES_WIDTH}
        height={RESCUES_HEIGHT}
      />
      <Composition
        id="MahakaryaKunoExplainer"
        component={MahakaryaKunoExplainer}
        durationInFrames={MAHAKARYA_DURATION}
        fps={MAHAKARYA_FPS}
        width={MAHAKARYA_WIDTH}
        height={MAHAKARYA_HEIGHT}
      />
      <Composition
        id="CandiBorobudurExplainer"
        component={CandiBorobudurExplainer}
        durationInFrames={BOROBUDUR_DURATION}
        fps={BOROBUDUR_FPS}
        width={BOROBUDUR_WIDTH}
        height={BOROBUDUR_HEIGHT}
      />
      <Composition
        id="MasjidIstiqlalExplainer"
        component={MasjidIstiqlalExplainer}
        durationInFrames={ISTIQLAL_DURATION}
        fps={ISTIQLAL_FPS}
        width={ISTIQLAL_WIDTH}
        height={ISTIQLAL_HEIGHT}
      />
      <Composition
        id="MenaraPisaExplainer"
        component={MenaraPisaExplainer}
        durationInFrames={PISA_DURATION}
        fps={PISA_FPS}
        width={PISA_WIDTH}
        height={PISA_HEIGHT}
      />
      <Composition
        id="CetbangMajapahitExplainer"
        component={CetbangMajapahitExplainer}
        durationInFrames={CETBANG_DURATION}
        fps={CETBANG_FPS}
        width={CETBANG_WIDTH}
        height={CETBANG_HEIGHT}
      />
      <Composition
        id="BentengButonExplainer"
        component={BentengButonExplainer}
        durationInFrames={BUTON_DURATION}
        fps={BUTON_FPS}
        width={BUTON_WIDTH}
        height={BUTON_HEIGHT}
      />
    </>
  );
};
