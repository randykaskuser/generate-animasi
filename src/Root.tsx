import React from "react";
import { Composition } from "remotion";
import { JembatanPasupatiExplainer } from "./JembatanPasupatiExplainer";
import { TroxlerFadingExplainer, DURATION_IN_FRAMES as TROXLER_DURATION } from "./TroxlerFadingExplainer";
import { CandiBajangRatuExplainer, DURATION_IN_FRAMES as BAJANG_RATU_DURATION } from "./CandiBajangRatuExplainer";
import { PhantomVibrationExplainer, DURATION_IN_FRAMES as PHANTOM_DURATION } from "./PhantomVibrationExplainer";
import { StBasilCathedralExplainer, DURATION_IN_FRAMES as ST_BASIL_DURATION } from "./StBasilCathedralExplainer";
import { PertengkaranKecilExplainer, DURATION_IN_FRAMES as PERTENGKARAN_DURATION } from "./PertengkaranKecilExplainer";
import { JembatanYoutefaExplainer, DURATION_IN_FRAMES as YOUTEFA_DURATION } from "./JembatanYoutefaExplainer";
import { McGurkEffectExplainer, DURATION_IN_FRAMES as MCGURK_DURATION } from "./McGurkEffectExplainer";
import { PalmJumeirahExplainer, DURATION_IN_FRAMES as PALM_DURATION } from "./PalmJumeirahExplainer";
import { BangunSebelumAlarmExplainer, DURATION_IN_FRAMES as ALARM_DURATION } from "./BangunSebelumAlarmExplainer";
import { MasjidRayaSumbarExplainer, DURATION_IN_FRAMES as MASJID_SUMBAR_DURATION } from "./MasjidRayaSumbarExplainer";
import { MemoriEmosionalIstriExplainer, DURATION_IN_FRAMES as MEMORI_ISTRI_DURATION } from "./MemoriEmosionalIstriExplainer";
import { PontDuGardExplainer, DURATION_IN_FRAMES as PONT_DU_GARD_DURATION } from "./PontDuGardExplainer";
import { StroopEffectExplainer, DURATION_IN_FRAMES as STROOP_DURATION } from "./StroopEffectExplainer";
import { FortRotterdamExplainer, DURATION_IN_FRAMES as ROTTERDAM_DURATION } from "./FortRotterdamExplainer";
import { FidgetingFokusExplainer, DURATION_IN_FRAMES as FIDGETING_DURATION } from "./FidgetingFokusExplainer";
import { ItaipuDamExplainer, DURATION_IN_FRAMES as ITAIPU_DURATION } from "./ItaipuDamExplainer";
import { SuamiJarangMengeluhExplainer, DURATION_IN_FRAMES as SUAMI_MENGELUH_DURATION } from "./SuamiJarangMengeluhExplainer";
import { KantorPosBandungExplainer, DURATION_IN_FRAMES as KANTOR_POS_DURATION } from "./KantorPosBandungExplainer";
import { SimultaneousContrastExplainer, DURATION_IN_FRAMES as CONTRAST_DURATION } from "./SimultaneousContrastExplainer";
import { ChichenItzaExplainer, DURATION_IN_FRAMES as CHICHEN_ITZA_DURATION } from "./ChichenItzaExplainer";
import { MenguapMenularExplainer, DURATION_IN_FRAMES as MENGUAP_DURATION } from "./MenguapMenularExplainer";
import { JembatanKartanegaraExplainer, DURATION_IN_FRAMES as KARTANEGARA_DURATION } from "./JembatanKartanegaraExplainer";
import { JarangUpdateSosmedExplainer, DURATION_IN_FRAMES as JARANG_UPDATE_DURATION } from "./JarangUpdateSosmedExplainer";
import { FalkirkWheelExplainer, DURATION_IN_FRAMES as FALKIRK_DURATION } from "./FalkirkWheelExplainer";
import { SizeWeightIllusionExplainer, DURATION_IN_FRAMES as SIZE_WEIGHT_DURATION } from "./SizeWeightIllusionExplainer";
import { CandiPlaosanExplainer, DURATION_IN_FRAMES as PLAOSAN_DURATION } from "./CandiPlaosanExplainer";
import { MerindingMusikExplainer, DURATION_IN_FRAMES as MERINDING_DURATION } from "./MerindingMusikExplainer";
import { PetraAlKhaznehExplainer, DURATION_IN_FRAMES as PETRA_DURATION } from "./PetraAlKhaznehExplainer";
import {
  BentengButonExplainer,
  DURATION_IN_FRAMES as BUTON_DURATION,
  VIDEO_FPS as BUTON_FPS,
  VIDEO_WIDTH as BUTON_WIDTH,
  VIDEO_HEIGHT as BUTON_HEIGHT,
} from "./BentengButonExplainer";
import {
  CetbangMajapahitExplainer,
  DURATION_IN_FRAMES as CETBANG_DURATION,
  VIDEO_FPS as CETBANG_FPS,
  VIDEO_WIDTH as CETBANG_WIDTH,
  VIDEO_HEIGHT as CETBANG_HEIGHT,
} from "./CetbangMajapahitExplainer";
import {
  BentengDedaunExplainer,
  DURATION_IN_FRAMES as BENTENG_DEDAUN_DURATION,
  VIDEO_FPS as BENTENG_DEDAUN_FPS,
  VIDEO_WIDTH as BENTENG_DEDAUN_WIDTH,
  VIDEO_HEIGHT as BENTENG_DEDAUN_HEIGHT,
} from "./BentengDedaunExplainer";
import {
  MenaraPisaExplainer,
  DURATION_IN_FRAMES as PISA_DURATION,
  VIDEO_FPS as PISA_FPS,
  VIDEO_WIDTH as PISA_WIDTH,
  VIDEO_HEIGHT as PISA_HEIGHT,
} from "./MenaraPisaExplainer";
import {
  MasjidIstiqlalExplainer,
  DURATION_IN_FRAMES as ISTIQLAL_DURATION,
  VIDEO_FPS as ISTIQLAL_FPS,
  VIDEO_WIDTH as ISTIQLAL_WIDTH,
  VIDEO_HEIGHT as ISTIQLAL_HEIGHT,
} from "./MasjidIstiqlalExplainer";
import {
  SarjanaMartabakExplainer,
  DURATION_IN_FRAMES as MARTABAK_DURATION,
  VIDEO_FPS as MARTABAK_FPS,
  VIDEO_WIDTH as MARTABAK_WIDTH,
  VIDEO_HEIGHT as MARTABAK_HEIGHT,
} from "./SarjanaMartabakExplainer";
import {
  CandiBorobudurExplainer,
  DURATION_IN_FRAMES as BOROBUDUR_DURATION,
  VIDEO_FPS as BOROBUDUR_FPS,
  VIDEO_WIDTH as BOROBUDUR_WIDTH,
  VIDEO_HEIGHT as BOROBUDUR_HEIGHT,
} from "./CandiBorobudurExplainer";
import {
  MahakaryaKunoExplainer,
  DURATION_IN_FRAMES as MAHAKARYA_DURATION,
  VIDEO_FPS as MAHAKARYA_FPS,
  VIDEO_WIDTH as MAHAKARYA_WIDTH,
  VIDEO_HEIGHT as MAHAKARYA_HEIGHT,
} from "./MahakaryaKunoExplainer";
import {
  KebaikanWarungExplainer,
  DURATION_IN_FRAMES as WARUNG_DURATION,
  VIDEO_FPS as WARUNG_FPS,
  VIDEO_WIDTH as WARUNG_WIDTH,
  VIDEO_HEIGHT as WARUNG_HEIGHT,
} from "./KebaikanWarungExplainer";
import {
  HajatanKampungExplainer,
  DURATION_IN_FRAMES as HAJATAN_DURATION,
  VIDEO_FPS as HAJATAN_FPS,
  VIDEO_WIDTH as HAJATAN_WIDTH,
  VIDEO_HEIGHT as HAJATAN_HEIGHT,
} from "./HajatanKampungExplainer";
import {
  EngineeringRescuesExplainer,
  DURATION_IN_FRAMES as RESCUES_DURATION,
  VIDEO_FPS as RESCUES_FPS,
  VIDEO_WIDTH as RESCUES_WIDTH,
  VIDEO_HEIGHT as RESCUES_HEIGHT,
} from "./EngineeringRescuesExplainer";
import {
  SasaksaatExplainer,
  DURATION_IN_FRAMES as SASAKSAAT_DURATION,
  VIDEO_FPS as SASAKSAAT_FPS,
  VIDEO_WIDTH as SASAKSAAT_WIDTH,
  VIDEO_HEIGHT as SASAKSAAT_HEIGHT,
} from "./SasaksaatExplainer";
import {
  LampuMerahExplainer,
  DURATION_IN_FRAMES as LAMPU_MERAH_DURATION,
  VIDEO_FPS as LAMPU_MERAH_FPS,
  VIDEO_WIDTH as LAMPU_MERAH_WIDTH,
  VIDEO_HEIGHT as LAMPU_MERAH_HEIGHT,
} from "./LampuMerahExplainer";
import {
  SimulasiDuaNegeriExplainer,
  DURATION_IN_FRAMES as SIMULASI_DURATION,
  VIDEO_FPS as SIMULASI_FPS,
  VIDEO_WIDTH as SIMULASI_WIDTH,
  VIDEO_HEIGHT as SIMULASI_HEIGHT,
} from "./SimulasiDuaNegeriExplainer";
import {
  WaktuDewasaExplainer,
  DURATION_IN_FRAMES as WAKTU_DEWASA_DURATION,
  VIDEO_FPS as WAKTU_DEWASA_FPS,
  VIDEO_WIDTH as WAKTU_DEWASA_WIDTH,
  VIDEO_HEIGHT as WAKTU_DEWASA_HEIGHT,
} from "./WaktuDewasaExplainer";
import {
  EurotunnelExplainer,
  DURATION_IN_FRAMES as EUROTUNNEL_DURATION,
  VIDEO_FPS as EUROTUNNEL_FPS,
  VIDEO_WIDTH as EUROTUNNEL_WIDTH,
  VIDEO_HEIGHT as EUROTUNNEL_HEIGHT,
} from "./EurotunnelExplainer";
import {
  PosRondaExplainer,
  DURATION_IN_FRAMES as POS_RONDA_DURATION,
  VIDEO_FPS as POS_RONDA_FPS,
  VIDEO_WIDTH as POS_RONDA_WIDTH,
  VIDEO_HEIGHT as POS_RONDA_HEIGHT,
} from "./PosRondaExplainer";
import {
  JatiluhurExplainer,
  DURATION_IN_FRAMES as JATILUHUR_DURATION,
  VIDEO_FPS as JATILUHUR_FPS,
  VIDEO_WIDTH as JATILUHUR_WIDTH,
  VIDEO_HEIGHT as JATILUHUR_HEIGHT,
} from "./JatiluhurExplainer";
import {
  LawangSewuExplainer,
  DURATION_IN_FRAMES as LAWANG_SEWU_DURATION,
  VIDEO_FPS as LAWANG_SEWU_FPS,
  VIDEO_WIDTH as LAWANG_SEWU_WIDTH,
  VIDEO_HEIGHT as LAWANG_SEWU_HEIGHT,
} from "./LawangSewuExplainer";
import {
  KalahCepatExplainer,
  DURATION_IN_FRAMES as KALAH_CEPAT_DURATION,
  VIDEO_FPS as KALAH_CEPAT_FPS,
  VIDEO_WIDTH as KALAH_CEPAT_WIDTH,
  VIDEO_HEIGHT as KALAH_CEPAT_HEIGHT,
} from "./KalahCepatExplainer";
import {
  JembatanCikubangExplainer,
  DURATION_IN_FRAMES as CIKUBANG_DURATION,
  VIDEO_FPS as CIKUBANG_FPS,
  VIDEO_WIDTH as CIKUBANG_WIDTH,
  VIDEO_HEIGHT as CIKUBANG_HEIGHT,
} from "./JembatanCikubangExplainer";
import {
  NungguViralExplainer,
  DURATION_IN_FRAMES as NUNGGU_VIRAL_DURATION,
  VIDEO_FPS as NUNGGU_VIRAL_FPS,
  VIDEO_WIDTH as NUNGGU_VIRAL_WIDTH,
  VIDEO_HEIGHT as NUNGGU_VIRAL_HEIGHT,
} from "./NungguViralExplainer";
import {
  HalBiasaExplainer,
  DURATION_IN_FRAMES as HAL_BIASA_DURATION,
  VIDEO_FPS as HAL_BIASA_FPS,
  VIDEO_WIDTH as HAL_BIASA_WIDTH,
  VIDEO_HEIGHT as HAL_BIASA_HEIGHT,
} from "./HalBiasaExplainer";
import {
  GedungDprExplainer,
  DURATION_IN_FRAMES as GEDUNG_DPR_DURATION,
  VIDEO_FPS as GEDUNG_DPR_FPS,
  VIDEO_WIDTH as GEDUNG_DPR_WIDTH,
  VIDEO_HEIGHT as GEDUNG_DPR_HEIGHT,
} from "./GedungDprExplainer";
import {
  BurjKhalifaExplainer,
  DURATION_IN_FRAMES as BURJ_KHALIFA_DURATION,
  VIDEO_FPS as BURJ_KHALIFA_FPS,
  VIDEO_WIDTH as BURJ_KHALIFA_WIDTH,
  VIDEO_HEIGHT as BURJ_KHALIFA_HEIGHT,
} from "./BurjKhalifaExplainer";
import {
  SeniBerdamaiExplainer,
  DURATION_IN_FRAMES as SENI_BERDAMAI_DURATION,
  VIDEO_FPS as SENI_BERDAMAI_FPS,
  VIDEO_WIDTH as SENI_BERDAMAI_WIDTH,
  VIDEO_HEIGHT as SENI_BERDAMAI_HEIGHT,
} from "./SeniBerdamaiExplainer";
import {
  StasiunGambirExplainer,
  DURATION_IN_FRAMES as STASIUN_GAMBIR_DURATION,
  VIDEO_FPS as STASIUN_GAMBIR_FPS,
  VIDEO_WIDTH as STASIUN_GAMBIR_WIDTH,
  VIDEO_HEIGHT as STASIUN_GAMBIR_HEIGHT,
} from "./StasiunGambirExplainer";
import {
  KelelahanTakTerlihatExplainer,
  DURATION_IN_FRAMES as KELELAHAN_DURATION,
  VIDEO_FPS as KELELAHAN_FPS,
  VIDEO_WIDTH as KELELAHAN_WIDTH,
  VIDEO_HEIGHT as KELELAHAN_HEIGHT,
} from "./KelelahanTakTerlihatExplainer";
import {
  TempatPulangDiriExplainer,
  DURATION_IN_FRAMES as TEMPAT_PULANG_DURATION,
  VIDEO_FPS as TEMPAT_PULANG_FPS,
  VIDEO_WIDTH as TEMPAT_PULANG_WIDTH,
  VIDEO_HEIGHT as TEMPAT_PULANG_HEIGHT,
} from "./TempatPulangDiriExplainer";
import {
  JembatanAmperaExplainer,
  DURATION_IN_FRAMES as AMPERA_DURATION,
  VIDEO_FPS as AMPERA_FPS,
  VIDEO_WIDTH as AMPERA_WIDTH,
  VIDEO_HEIGHT as AMPERA_HEIGHT,
} from "./JembatanAmperaExplainer";
import {
  GajiNaikTenangHilangExplainer,
  DURATION_IN_FRAMES as GAJI_NAIK_DURATION,
  VIDEO_FPS as GAJI_NAIK_FPS,
  VIDEO_WIDTH as GAJI_NAIK_WIDTH,
  VIDEO_HEIGHT as GAJI_NAIK_HEIGHT,
} from "./GajiNaikTenangHilangExplainer";
import {
  SydneyOperaHouseExplainer,
  DURATION_IN_FRAMES as SYDNEY_OPERA_DURATION,
  VIDEO_FPS as SYDNEY_OPERA_FPS,
  VIDEO_WIDTH as SYDNEY_OPERA_WIDTH,
  VIDEO_HEIGHT as SYDNEY_OPERA_HEIGHT,
} from "./SydneyOperaHouseExplainer";
import {
  HujanWarungKopiExplainer,
  DURATION_IN_FRAMES as HUJAN_WARUNG_DURATION,
  VIDEO_FPS as HUJAN_WARUNG_FPS,
  VIDEO_WIDTH as HUJAN_WARUNG_WIDTH,
  VIDEO_HEIGHT as HUJAN_WARUNG_HEIGHT,
} from "./HujanWarungKopiExplainer";
import {
  StasiunTanjungPriokExplainer,
  DURATION_IN_FRAMES as TANJUNG_PRIOK_DURATION,
  VIDEO_FPS as TANJUNG_PRIOK_FPS,
  VIDEO_WIDTH as TANJUNG_PRIOK_WIDTH,
  VIDEO_HEIGHT as TANJUNG_PRIOK_HEIGHT,
} from "./StasiunTanjungPriokExplainer";
import {
  SeniBerkataCukupExplainer,
  DURATION_IN_FRAMES as SENI_CUKUP_DURATION,
  VIDEO_FPS as SENI_CUKUP_FPS,
  VIDEO_WIDTH as SENI_CUKUP_WIDTH,
  VIDEO_HEIGHT as SENI_CUKUP_HEIGHT,
} from "./SeniBerkataCukupExplainer";
import {
  GedungSateExplainer,
  DURATION_IN_FRAMES as GEDUNG_SATE_DURATION,
  VIDEO_FPS as GEDUNG_SATE_FPS,
  VIDEO_WIDTH as GEDUNG_SATE_WIDTH,
  VIDEO_HEIGHT as GEDUNG_SATE_HEIGHT,
} from "./GedungSateExplainer";
import {
  ColosseumExplainer,
  DURATION_IN_FRAMES as COLOSSEUM_DURATION,
  VIDEO_FPS as COLOSSEUM_FPS,
  VIDEO_WIDTH as COLOSSEUM_WIDTH,
  VIDEO_HEIGHT as COLOSSEUM_HEIGHT,
} from "./ColosseumExplainer";
import {
  OrangTuaSakitExplainer,
  DURATION_IN_FRAMES as ORANG_TUA_SAKIT_DURATION,
  VIDEO_FPS as ORANG_TUA_SAKIT_FPS,
  VIDEO_WIDTH as ORANG_TUA_SAKIT_WIDTH,
  VIDEO_HEIGHT as ORANG_TUA_SAKIT_HEIGHT,
} from "./OrangTuaSakitExplainer";
import {
  SistemPendidikanNilaiExplainer,
  DURATION_IN_FRAMES as PENDIDIKAN_NILAI_DURATION,
  VIDEO_FPS as PENDIDIKAN_NILAI_FPS,
  VIDEO_WIDTH as PENDIDIKAN_NILAI_WIDTH,
  VIDEO_HEIGHT as PENDIDIKAN_NILAI_HEIGHT,
} from "./SistemPendidikanNilaiExplainer";
import {
  MachuPicchuExplainer,
  DURATION_IN_FRAMES as MACHU_PICCHU_DURATION,
  VIDEO_FPS as MACHU_PICCHU_FPS,
  VIDEO_WIDTH as MACHU_PICCHU_WIDTH,
  VIDEO_HEIGHT as MACHU_PICCHU_HEIGHT,
} from "./MachuPicchuExplainer";
import {
  MenundaMemintaMaafExplainer,
  DURATION_IN_FRAMES as MENUNDA_MAAF_DURATION,
  VIDEO_FPS as MENUNDA_MAAF_FPS,
  VIDEO_WIDTH as MENUNDA_MAAF_WIDTH,
  VIDEO_HEIGHT as MENUNDA_MAAF_HEIGHT,
} from "./MenundaMemintaMaafExplainer";
import {
  OlehOlehPulangKerjaExplainer,
  DURATION_IN_FRAMES as OLEH_OLEH_DURATION,
  VIDEO_FPS as OLEH_OLEH_FPS,
  VIDEO_WIDTH as OLEH_OLEH_WIDTH,
  VIDEO_HEIGHT as OLEH_OLEH_HEIGHT,
} from "./OlehOlehPulangKerjaExplainer";
import {
  ProyekTrotoarAkhirTahunExplainer,
  DURATION_IN_FRAMES as TROTOAR_AKHIR_DURATION,
  VIDEO_FPS as TROTOAR_AKHIR_FPS,
  VIDEO_WIDTH as TROTOAR_AKHIR_WIDTH,
  VIDEO_HEIGHT as TROTOAR_AKHIR_HEIGHT,
} from "./ProyekTrotoarAkhirTahunExplainer";
import {
  KeratonYogyakartaExplainer,
  DURATION_IN_FRAMES as KERATON_YOGYA_DURATION,
  VIDEO_FPS as KERATON_YOGYA_FPS,
  VIDEO_WIDTH as KERATON_YOGYA_WIDTH,
  VIDEO_HEIGHT as KERATON_YOGYA_HEIGHT,
} from "./KeratonYogyakartaExplainer";
import {
  SagradaFamiliaExplainer,
  DURATION_IN_FRAMES as SAGRADA_DURATION,
  VIDEO_FPS as SAGRADA_FPS,
  VIDEO_WIDTH as SAGRADA_WIDTH,
  VIDEO_HEIGHT as SAGRADA_HEIGHT,
} from "./SagradaFamiliaExplainer";
import {
  JembatanRumpiangExplainer,
  DURATION_IN_FRAMES as RUMPIANG_DURATION,
  VIDEO_FPS as RUMPIANG_FPS,
  VIDEO_WIDTH as RUMPIANG_WIDTH,
  VIDEO_HEIGHT as RUMPIANG_HEIGHT,
} from "./JembatanRumpiangExplainer";
import {
  HargaDiriPekerjaanExplainer,
  DURATION_IN_FRAMES as HARGA_DIRI_DURATION,
  VIDEO_FPS as HARGA_DIRI_FPS,
  VIDEO_WIDTH as HARGA_DIRI_WIDTH,
  VIDEO_HEIGHT as HARGA_DIRI_HEIGHT,
} from "./HargaDiriPekerjaanExplainer";
import {
  Taipei101Explainer,
  DURATION_IN_FRAMES as TAIPEI_DURATION,
  VIDEO_FPS as TAIPEI_FPS,
  VIDEO_WIDTH as TAIPEI_WIDTH,
  VIDEO_HEIGHT as TAIPEI_HEIGHT,
} from "./Taipei101Explainer";
import {
  MesinJahitSarjanaExplainer,
  DURATION_IN_FRAMES as MESIN_JAHIT_DURATION,
  VIDEO_FPS as MESIN_JAHIT_FPS,
  VIDEO_WIDTH as MESIN_JAHIT_WIDTH,
  VIDEO_HEIGHT as MESIN_JAHIT_HEIGHT,
} from "./MesinJahitSarjanaExplainer";
import {
  BentengBelgicaExplainer,
  DURATION_IN_FRAMES as BELGICA_DURATION,
  VIDEO_FPS as BELGICA_FPS,
  VIDEO_WIDTH as BELGICA_WIDTH,
  VIDEO_HEIGHT as BELGICA_HEIGHT,
} from "./BentengBelgicaExplainer";
import {
  BantuanSimbolisExplainer,
  DURATION_IN_FRAMES as BANTUAN_SIMBOLIS_DURATION,
  VIDEO_FPS as BANTUAN_SIMBOLIS_FPS,
  VIDEO_WIDTH as BANTUAN_SIMBOLIS_WIDTH,
  VIDEO_HEIGHT as BANTUAN_SIMBOLIS_HEIGHT,
} from "./BantuanSimbolisExplainer";
import {
  PiramidaAgungGizaExplainer,
  DURATION_IN_FRAMES as GIZA_DURATION,
  VIDEO_FPS as GIZA_FPS,
  VIDEO_WIDTH as GIZA_WIDTH,
  VIDEO_HEIGHT as GIZA_HEIGHT,
} from "./PiramidaAgungGizaExplainer";
import {
  MaafTerimaKasihExplainer,
  DURATION_IN_FRAMES as MAAF_TK_DURATION,
  VIDEO_FPS as MAAF_TK_FPS,
  VIDEO_WIDTH as MAAF_TK_WIDTH,
  VIDEO_HEIGHT as MAAF_TK_HEIGHT,
} from "./MaafTerimaKasihExplainer";
import {
  CandiSewuExplainer,
  DURATION_IN_FRAMES as CANDI_SEWU_DURATION,
  VIDEO_FPS as CANDI_SEWU_FPS,
  VIDEO_WIDTH as CANDI_SEWU_WIDTH,
  VIDEO_HEIGHT as CANDI_SEWU_HEIGHT,
} from "./CandiSewuExplainer";
import {
  TehPosSubuhExplainer,
  DURATION_IN_FRAMES as TEH_POS_DURATION,
  VIDEO_FPS as TEH_POS_FPS,
  VIDEO_WIDTH as TEH_POS_WIDTH,
  VIDEO_HEIGHT as TEH_POS_HEIGHT,
} from "./TehPosSubuhExplainer";
import {
  JembatanBaritoExplainer,
  DURATION_IN_FRAMES as BARITO_DURATION,
  VIDEO_FPS as BARITO_FPS,
  VIDEO_WIDTH as BARITO_WIDTH,
  VIDEO_HEIGHT as BARITO_HEIGHT,
} from "./JembatanBaritoExplainer";
import {
  RapatAnggaranKajianExplainer,
  DURATION_IN_FRAMES as RAPAT_ANGGARAN_DURATION,
  VIDEO_FPS as RAPAT_ANGGARAN_FPS,
  VIDEO_WIDTH as RAPAT_ANGGARAN_WIDTH,
  VIDEO_HEIGHT as RAPAT_ANGGARAN_HEIGHT,
} from "./RapatAnggaranKajianExplainer";
import {
  HagiaSophiaExplainer,
  DURATION_IN_FRAMES as HAGIA_DURATION,
  VIDEO_FPS as HAGIA_FPS,
  VIDEO_WIDTH as HAGIA_WIDTH,
  VIDEO_HEIGHT as HAGIA_HEIGHT,
} from "./HagiaSophiaExplainer";
import {
  TakutBiasaSajaExplainer,
  DURATION_IN_FRAMES as TAKUT_BIASA_DURATION,
  VIDEO_FPS as TAKUT_BIASA_FPS,
  VIDEO_WIDTH as TAKUT_BIASA_WIDTH,
  VIDEO_HEIGHT as TAKUT_BIASA_HEIGHT,
} from "./TakutBiasaSajaExplainer";
import {
  MasjidMenaraKudusExplainer,
  DURATION_IN_FRAMES as MENARA_KUDUS_DURATION,
  VIDEO_FPS as MENARA_KUDUS_FPS,
  VIDEO_WIDTH as MENARA_KUDUS_WIDTH,
  VIDEO_HEIGHT as MENARA_KUDUS_HEIGHT,
} from "./MasjidMenaraKudusExplainer";
import {
  DorongMotorHujanExplainer,
  DURATION_IN_FRAMES as DORONG_MOTOR_DURATION,
  VIDEO_FPS as DORONG_MOTOR_FPS,
  VIDEO_WIDTH as DORONG_MOTOR_WIDTH,
  VIDEO_HEIGHT as DORONG_MOTOR_HEIGHT,
} from "./DorongMotorHujanExplainer";
import {
  BendunganHooverExplainer,
  DURATION_IN_FRAMES as HOOVER_DURATION,
  VIDEO_FPS as HOOVER_FPS,
  VIDEO_WIDTH as HOOVER_WIDTH,
  VIDEO_HEIGHT as HOOVER_HEIGHT,
} from "./BendunganHooverExplainer";
import {
  SpandukSampahExplainer,
  DURATION_IN_FRAMES as SPANDUK_SAMPAH_DURATION,
  VIDEO_FPS as SPANDUK_SAMPAH_FPS,
  VIDEO_WIDTH as SPANDUK_SAMPAH_WIDTH,
  VIDEO_HEIGHT as SPANDUK_SAMPAH_HEIGHT,
} from "./SpandukSampahExplainer";
import {
  TerusanPanamaExplainer,
  DURATION_IN_FRAMES as PANAMA_DURATION,
  VIDEO_FPS as PANAMA_FPS,
  VIDEO_WIDTH as PANAMA_WIDTH,
  VIDEO_HEIGHT as PANAMA_HEIGHT,
} from "./TerusanPanamaExplainer";
import {
  MelepaskanLuarKendaliExplainer,
  DURATION_IN_FRAMES as LUAR_KENDALI_DURATION,
  VIDEO_FPS as LUAR_KENDALI_FPS,
  VIDEO_WIDTH as LUAR_KENDALI_WIDTH,
  VIDEO_HEIGHT as LUAR_KENDALI_HEIGHT,
} from "./MelepaskanLuarKendaliExplainer";
import {
  KursiTungguPuskesmasExplainer,
  DURATION_IN_FRAMES as PUSKESMAS_DURATION,
  VIDEO_FPS as PUSKESMAS_FPS,
  VIDEO_WIDTH as PUSKESMAS_WIDTH,
  VIDEO_HEIGHT as PUSKESMAS_HEIGHT,
} from "./KursiTungguPuskesmasExplainer";
import {
  HargaNaikUpahDiamExplainer,
  DURATION_IN_FRAMES as HARGA_NAIK_DURATION,
  VIDEO_FPS as HARGA_NAIK_FPS,
  VIDEO_WIDTH as HARGA_NAIK_WIDTH,
  VIDEO_HEIGHT as HARGA_NAIK_HEIGHT,
} from "./HargaNaikUpahDiamExplainer";
import {
  JakartaInternationalStadiumExplainer,
  DURATION_IN_FRAMES as JIS_DURATION,
  VIDEO_FPS as JIS_FPS,
  VIDEO_WIDTH as JIS_WIDTH,
  VIDEO_HEIGHT as JIS_HEIGHT,
} from "./JakartaInternationalStadiumExplainer";
import {
  JembatanMahuluExplainer,
  DURATION_IN_FRAMES as MAHULU_DURATION,
  VIDEO_FPS as MAHULU_FPS,
  VIDEO_WIDTH as MAHULU_WIDTH,
  VIDEO_HEIGHT as MAHULU_HEIGHT,
} from "./JembatanMahuluExplainer";
import {
  JembatanMahkota2Explainer,
  DURATION_IN_FRAMES as MAHKOTA2_DURATION,
  VIDEO_FPS as MAHKOTA2_FPS,
  VIDEO_WIDTH as MAHKOTA2_WIDTH,
  VIDEO_HEIGHT as MAHKOTA2_HEIGHT,
} from "./JembatanMahkota2Explainer";
import {
  LupaKemenanganKecilExplainer,
  DURATION_IN_FRAMES as KEMENANGAN_KECIL_DURATION,
  VIDEO_FPS as KEMENANGAN_KECIL_FPS,
  VIDEO_WIDTH as KEMENANGAN_KECIL_WIDTH,
  VIDEO_HEIGHT as KEMENANGAN_KECIL_HEIGHT,
} from "./LupaKemenanganKecilExplainer";
import {
  BentengMarlboroughExplainer,
  DURATION_IN_FRAMES as MARLBOROUGH_DURATION,
  VIDEO_FPS as MARLBOROUGH_FPS,
  VIDEO_WIDTH as MARLBOROUGH_WIDTH,
  VIDEO_HEIGHT as MARLBOROUGH_HEIGHT,
} from "./BentengMarlboroughExplainer";
import {
  JatahPenjagaMalamExplainer,
  DURATION_IN_FRAMES as JATAH_PENJAGA_DURATION,
  VIDEO_FPS as JATAH_PENJAGA_FPS,
  VIDEO_WIDTH as JATAH_PENJAGA_WIDTH,
  VIDEO_HEIGHT as JATAH_PENJAGA_HEIGHT,
} from "./JatahPenjagaMalamExplainer";
import {
  PetronasTwinTowersExplainer,
  DURATION_IN_FRAMES as PETRONAS_DURATION,
  VIDEO_FPS as PETRONAS_FPS,
  VIDEO_WIDTH as PETRONAS_WIDTH,
  VIDEO_HEIGHT as PETRONAS_HEIGHT,
} from "./PetronasTwinTowersExplainer";
import {
  JalanDisulapPejabatExplainer,
  DURATION_IN_FRAMES as JALAN_DISULAP_DURATION,
  VIDEO_FPS as JALAN_DISULAP_FPS,
  VIDEO_WIDTH as JALAN_DISULAP_WIDTH,
  VIDEO_HEIGHT as JALAN_DISULAP_HEIGHT,
} from "./JalanDisulapPejabatExplainer";
import {
  TamanSariExplainer,
  DURATION_IN_FRAMES as TAMAN_SARI_DURATION,
  VIDEO_FPS as TAMAN_SARI_FPS,
  VIDEO_WIDTH as TAMAN_SARI_WIDTH,
  VIDEO_HEIGHT as TAMAN_SARI_HEIGHT,
} from "./TamanSariExplainer";
import {
  BerdamaiTemanMenjauhExplainer,
  DURATION_IN_FRAMES as BERDAMAI_TEMAN_DURATION,
  VIDEO_FPS as BERDAMAI_TEMAN_FPS,
  VIDEO_WIDTH as BERDAMAI_TEMAN_WIDTH,
  VIDEO_HEIGHT as BERDAMAI_TEMAN_HEIGHT,
} from "./BerdamaiTemanMenjauhExplainer";
import {
  MillauViaductExplainer,
  DURATION_IN_FRAMES as MILLAU_VIADUCT_DURATION,
  VIDEO_FPS as MILLAU_VIADUCT_FPS,
  VIDEO_WIDTH as MILLAU_VIADUCT_WIDTH,
  VIDEO_HEIGHT as MILLAU_VIADUCT_HEIGHT,
} from "./MillauViaductExplainer";
import {
  BelSepedaJajananExplainer,
  DURATION_IN_FRAMES as BEL_SEPEDA_DURATION,
  VIDEO_FPS as BEL_SEPEDA_FPS,
  VIDEO_WIDTH as BEL_SEPEDA_WIDTH,
  VIDEO_HEIGHT as BEL_SEPEDA_HEIGHT,
} from "./BelSepedaJajananExplainer";
import {
  IstanaMaimunExplainer,
  DURATION_IN_FRAMES as ISTANA_MAIMUN_DURATION,
  VIDEO_FPS as ISTANA_MAIMUN_FPS,
  VIDEO_WIDTH as ISTANA_MAIMUN_WIDTH,
  VIDEO_HEIGHT as ISTANA_MAIMUN_HEIGHT,
} from "./IstanaMaimunExplainer";
import {
  FotokopiKtpExplainer,
  DURATION_IN_FRAMES as FOTOKOPI_KTP_DURATION,
  VIDEO_FPS as FOTOKOPI_KTP_FPS,
  VIDEO_WIDTH as FOTOKOPI_KTP_WIDTH,
  VIDEO_HEIGHT as FOTOKOPI_KTP_HEIGHT,
} from "./FotokopiKtpExplainer";
import {
  EmpireStateBuildingExplainer,
  DURATION_IN_FRAMES as EMPIRE_STATE_DURATION,
  VIDEO_FPS as EMPIRE_STATE_FPS,
  VIDEO_WIDTH as EMPIRE_STATE_WIDTH,
  VIDEO_HEIGHT as EMPIRE_STATE_HEIGHT,
} from "./EmpireStateBuildingExplainer";
import {
  MenghakimiDiriSendiriExplainer,
  DURATION_IN_FRAMES as MENGHAKIMI_DIRI_DURATION,
  VIDEO_FPS as MENGHAKIMI_DIRI_FPS,
  VIDEO_WIDTH as MENGHAKIMI_DIRI_WIDTH,
  VIDEO_HEIGHT as MENGHAKIMI_DIRI_HEIGHT,
} from "./MenghakimiDiriSendiriExplainer";
import {
  JembatanCisomangExplainer,
  DURATION_IN_FRAMES as JEMBATAN_CISOMANG_DURATION,
  VIDEO_FPS as JEMBATAN_CISOMANG_FPS,
  VIDEO_WIDTH as JEMBATAN_CISOMANG_WIDTH,
  VIDEO_HEIGHT as JEMBATAN_CISOMANG_HEIGHT,
} from "./JembatanCisomangExplainer";
import {
  TimbanganPasarExplainer,
  DURATION_IN_FRAMES as TIMBANGAN_PASAR_DURATION,
  VIDEO_FPS as TIMBANGAN_PASAR_FPS,
  VIDEO_WIDTH as TIMBANGAN_PASAR_WIDTH,
  VIDEO_HEIGHT as TIMBANGAN_PASAR_HEIGHT,
} from "./TimbanganPasarExplainer";
import {
  TerusanSuezExplainer,
  DURATION_IN_FRAMES as TERUSAN_SUEZ_DURATION,
  VIDEO_FPS as TERUSAN_SUEZ_FPS,
  VIDEO_WIDTH as TERUSAN_SUEZ_WIDTH,
  VIDEO_HEIGHT as TERUSAN_SUEZ_HEIGHT,
} from "./TerusanSuezExplainer";
import {
  FasilitasCantikBrosurExplainer,
  DURATION_IN_FRAMES as FASILITAS_BROSUR_DURATION,
  VIDEO_FPS as FASILITAS_BROSUR_FPS,
  VIDEO_WIDTH as FASILITAS_BROSUR_WIDTH,
  VIDEO_HEIGHT as FASILITAS_BROSUR_HEIGHT,
} from "./FasilitasCantikBrosurExplainer";
import {
  KatedralJakartaExplainer,
  DURATION_IN_FRAMES as KATEDRAL_JAKARTA_DURATION,
  VIDEO_FPS as KATEDRAL_JAKARTA_FPS,
  VIDEO_WIDTH as KATEDRAL_JAKARTA_WIDTH,
  VIDEO_HEIGHT as KATEDRAL_JAKARTA_HEIGHT,
} from "./KatedralJakartaExplainer";
import {
  AturanTajamKeBawahExplainer,
  DURATION_IN_FRAMES as ATURAN_TAJAM_DURATION,
  VIDEO_FPS as ATURAN_TAJAM_FPS,
  VIDEO_WIDTH as ATURAN_TAJAM_WIDTH,
  VIDEO_HEIGHT as ATURAN_TAJAM_HEIGHT,
} from "./AturanTajamKeBawahExplainer";
import {
  StasiunBandungExplainer,
  DURATION_IN_FRAMES as STASIUN_BANDUNG_DURATION,
  VIDEO_FPS as STASIUN_BANDUNG_FPS,
  VIDEO_WIDTH as STASIUN_BANDUNG_WIDTH,
  VIDEO_HEIGHT as STASIUN_BANDUNG_HEIGHT,
} from "./StasiunBandungExplainer";
import {
  SpandukJanjiPintuKantorExplainer,
  DURATION_IN_FRAMES as SPANDUK_PINTU_DURATION,
  VIDEO_FPS as SPANDUK_PINTU_FPS,
  VIDEO_WIDTH as SPANDUK_PINTU_WIDTH,
  VIDEO_HEIGHT as SPANDUK_PINTU_HEIGHT,
} from "./SpandukJanjiPintuKantorExplainer";
import {
  ParthenonExplainer,
  DURATION_IN_FRAMES as PARTHENON_DURATION,
  VIDEO_FPS as PARTHENON_FPS,
  VIDEO_WIDTH as PARTHENON_WIDTH,
  VIDEO_HEIGHT as PARTHENON_HEIGHT,
} from "./ParthenonExplainer";
import {
  PajakTepatLayananTerlambatExplainer,
  DURATION_IN_FRAMES as PAJAK_LAYANAN_DURATION,
  VIDEO_FPS as PAJAK_LAYANAN_FPS,
  VIDEO_WIDTH as PAJAK_LAYANAN_WIDTH,
  VIDEO_HEIGHT as PAJAK_LAYANAN_HEIGHT,
} from "./PajakTepatLayananTerlambatExplainer";
import {
  MasjidRayaBaiturrahmanExplainer,
  DURATION_IN_FRAMES as BAITURRAHMAN_DURATION,
  VIDEO_FPS as BAITURRAHMAN_FPS,
  VIDEO_WIDTH as BAITURRAHMAN_WIDTH,
  VIDEO_HEIGHT as BAITURRAHMAN_HEIGHT,
} from "./MasjidRayaBaiturrahmanExplainer";
import {
  HarusTerlihatBaikExplainer,
  DURATION_IN_FRAMES as HARUS_BAIK_DURATION,
  VIDEO_FPS as HARUS_BAIK_FPS,
  VIDEO_WIDTH as HARUS_BAIK_WIDTH,
  VIDEO_HEIGHT as HARUS_BAIK_HEIGHT,
} from "./HarusTerlihatBaikExplainer";
import {
  CandiPrambananExplainer,
  DURATION_IN_FRAMES as PRAMBANAN_DURATION,
  VIDEO_FPS as PRAMBANAN_FPS,
  VIDEO_WIDTH as PRAMBANAN_WIDTH,
  VIDEO_HEIGHT as PRAMBANAN_HEIGHT,
} from "./CandiPrambananExplainer";
import {
  BentengVanDerWijckExplainer,
  DURATION_IN_FRAMES as BENTENG_VDW_DURATION,
  VIDEO_FPS as BENTENG_VDW_FPS,
  VIDEO_WIDTH as BENTENG_VDW_WIDTH,
  VIDEO_HEIGHT as BENTENG_VDW_HEIGHT,
} from "./BentengVanDerWijckExplainer";
import {
  SeniMenerimaPerjuanganExplainer,
  DURATION_IN_FRAMES as SENI_PERJUANGAN_DURATION,
  VIDEO_FPS as SENI_PERJUANGAN_FPS,
  VIDEO_WIDTH as SENI_PERJUANGAN_WIDTH,
  VIDEO_HEIGHT as SENI_PERJUANGAN_HEIGHT,
} from "./SeniMenerimaPerjuanganExplainer";
import {
  KalahSebelumMulaiExplainer,
  DURATION_IN_FRAMES as KALAH_MULAI_DURATION,
  VIDEO_FPS as KALAH_MULAI_FPS,
  VIDEO_WIDTH as KALAH_MULAI_WIDTH,
  VIDEO_HEIGHT as KALAH_MULAI_HEIGHT,
} from "./KalahSebelumMulaiExplainer";
import {
  NantiKalauSudahKayaExplainer,
  DURATION_IN_FRAMES as NANTI_KAYA_DURATION,
  VIDEO_FPS as NANTI_KAYA_FPS,
  VIDEO_WIDTH as NANTI_KAYA_WIDTH,
  VIDEO_HEIGHT as NANTI_KAYA_HEIGHT,
} from "./NantiKalauSudahKayaExplainer";
import {
  BendunganAswanExplainer,
  DURATION_IN_FRAMES as ASWAN_DURATION,
  VIDEO_FPS as ASWAN_FPS,
  VIDEO_WIDTH as ASWAN_WIDTH,
  VIDEO_HEIGHT as ASWAN_HEIGHT,
} from "./BendunganAswanExplainer";
import {
  ObrolanTerasPagiExplainer,
  DURATION_IN_FRAMES as OBROLAN_TERAS_DURATION,
  VIDEO_FPS as OBROLAN_TERAS_FPS,
  VIDEO_WIDTH as OBROLAN_TERAS_WIDTH,
  VIDEO_HEIGHT as OBROLAN_TERAS_HEIGHT,
} from "./ObrolanTerasPagiExplainer";
import {
  JembatanKelok9Explainer,
  DURATION_IN_FRAMES as KELOK9_DURATION,
  VIDEO_FPS as KELOK9_FPS,
  VIDEO_WIDTH as KELOK9_WIDTH,
  VIDEO_HEIGHT as KELOK9_HEIGHT,
} from "./JembatanKelok9Explainer";
import {
  KursiKosongTransportasiExplainer,
  DURATION_IN_FRAMES as KURSI_KOSONG_DURATION,
  VIDEO_FPS as KURSI_KOSONG_FPS,
  VIDEO_WIDTH as KURSI_KOSONG_WIDTH,
  VIDEO_HEIGHT as KURSI_KOSONG_HEIGHT,
} from "./KursiKosongTransportasiExplainer";
import {
  TajMahalExplainer,
  DURATION_IN_FRAMES as TAJ_MAHAL_DURATION,
  VIDEO_FPS as TAJ_MAHAL_FPS,
  VIDEO_WIDTH as TAJ_MAHAL_WIDTH,
  VIDEO_HEIGHT as TAJ_MAHAL_HEIGHT,
} from "./TajMahalExplainer";
import {
  NungguAmanExplainer,
  DURATION_IN_FRAMES as NUNGGU_AMAN_DURATION,
  VIDEO_FPS as NUNGGU_AMAN_FPS,
  VIDEO_WIDTH as NUNGGU_AMAN_WIDTH,
  VIDEO_HEIGHT as NUNGGU_AMAN_HEIGHT,
} from "./NungguAmanExplainer";
import {
  JembatanMahakamExplainer,
  DURATION_IN_FRAMES as MAHAKAM_DURATION,
  VIDEO_FPS as MAHAKAM_FPS,
  VIDEO_WIDTH as MAHAKAM_WIDTH,
  VIDEO_HEIGHT as MAHAKAM_HEIGHT,
} from "./JembatanMahakamExplainer";
import {
  DedaunTest10s,
  DURATION_IN_FRAMES as DEDAUN_DURATION,
  VIDEO_FPS as DEDAUN_FPS,
  VIDEO_WIDTH as DEDAUN_WIDTH,
  VIDEO_HEIGHT as DEDAUN_HEIGHT,
} from "./DedaunTest10s";
import {
  MarinaBaySandsExplainer,
  DURATION_IN_FRAMES as MBS_DURATION,
  VIDEO_FPS as MBS_FPS,
  VIDEO_WIDTH as MBS_WIDTH,
  VIDEO_HEIGHT as MBS_HEIGHT,
} from "./MarinaBaySandsExplainer";
import {
  KursiTerasMasjidExplainer,
  DURATION_IN_FRAMES as MASJID_MAGHRIB_DURATION,
  VIDEO_FPS as MASJID_MAGHRIB_FPS,
  VIDEO_WIDTH as MASJID_MAGHRIB_WIDTH,
  VIDEO_HEIGHT as MASJID_MAGHRIB_HEIGHT,
} from "./KursiTerasMasjidExplainer";
import {
  JembatanSiakExplainer,
  DURATION_IN_FRAMES as SIAK_DURATION,
  VIDEO_FPS as SIAK_FPS,
  VIDEO_WIDTH as SIAK_WIDTH,
  VIDEO_HEIGHT as SIAK_HEIGHT,
} from "./JembatanSiakExplainer";
import {
  LelahDepanLayarExplainer,
  DURATION_IN_FRAMES as LELAH_LAYAR_DURATION,
  VIDEO_FPS as LELAH_LAYAR_FPS,
  VIDEO_WIDTH as LELAH_LAYAR_WIDTH,
  VIDEO_HEIGHT as LELAH_LAYAR_HEIGHT,
} from "./LelahDepanLayarExplainer";
import {
  BurjAlArabExplainer,
  DURATION_IN_FRAMES as BURJ_ARAB_DURATION,
  VIDEO_FPS as BURJ_ARAB_FPS,
  VIDEO_WIDTH as BURJ_ARAB_WIDTH,
  VIDEO_HEIGHT as BURJ_ARAB_HEIGHT,
} from "./BurjAlArabExplainer";
import {
  WaktuMacetExplainer,
  DURATION_IN_FRAMES as WAKTU_MACET_DURATION,
  VIDEO_FPS as WAKTU_MACET_FPS,
  VIDEO_WIDTH as WAKTU_MACET_WIDTH,
  VIDEO_HEIGHT as WAKTU_MACET_HEIGHT,
} from "./WaktuMacetExplainer";
import {
  SuaraHujanTenangExplainer,
  DURATION_IN_FRAMES as SUARA_HUJAN_DURATION,
  VIDEO_FPS as SUARA_HUJAN_FPS,
  VIDEO_WIDTH as SUARA_HUJAN_WIDTH,
  VIDEO_HEIGHT as SUARA_HUJAN_HEIGHT,
} from "./SuaraHujanTenangExplainer";
import {
  GedungMerdekaExplainer,
  DURATION_IN_FRAMES as GEDUNG_MERDEKA_DURATION,
  VIDEO_FPS as GEDUNG_MERDEKA_FPS,
  VIDEO_WIDTH as GEDUNG_MERDEKA_WIDTH,
  VIDEO_HEIGHT as GEDUNG_MERDEKA_HEIGHT,
} from "./GedungMerdekaExplainer";

import {
  GotthardBaseTunnelExplainer,
  DURATION_IN_FRAMES as GOTTHARD_DURATION,
  VIDEO_FPS as GOTTHARD_FPS,
  VIDEO_WIDTH as GOTTHARD_WIDTH,
  VIDEO_HEIGHT as GOTTHARD_HEIGHT,
} from "./GotthardBaseTunnelExplainer";

import {
  DiskonOngkirBiasExplainer,
  DURATION_IN_FRAMES as DISKON_BIAS_DURATION,
  VIDEO_FPS as DISKON_BIAS_FPS,
  VIDEO_WIDTH as DISKON_BIAS_WIDTH,
  VIDEO_HEIGHT as DISKON_BIAS_HEIGHT,
} from "./DiskonOngkirBiasExplainer";

import {
  IstanaTampaksiringExplainer,
  DURATION_IN_FRAMES as TAMPAKSIRING_DURATION,
  VIDEO_FPS as TAMPAKSIRING_FPS,
  VIDEO_WIDTH as TAMPAKSIRING_WIDTH,
  VIDEO_HEIGHT as TAMPAKSIRING_HEIGHT,
} from "./IstanaTampaksiringExplainer";

import {
  IdeSaatMandiTidurExplainer,
  DURATION_IN_FRAMES as IDE_MANDI_DURATION,
  VIDEO_FPS as IDE_MANDI_FPS,
  VIDEO_WIDTH as IDE_MANDI_WIDTH,
  VIDEO_HEIGHT as IDE_MANDI_HEIGHT,
} from "./IdeSaatMandiTidurExplainer";

import {
  JembatanBarelangExplainer,
  DURATION_IN_FRAMES as BARELANG_DURATION,
  VIDEO_FPS as BARELANG_FPS,
  VIDEO_WIDTH as BARELANG_WIDTH,
  VIDEO_HEIGHT as BARELANG_HEIGHT,
} from "./JembatanBarelangExplainer";

import {
  BeritaBurukBiasExplainer,
  DURATION_IN_FRAMES as BERITA_BURUK_DURATION,
  VIDEO_FPS as BERITA_BURUK_FPS,
  VIDEO_WIDTH as BERITA_BURUK_WIDTH,
  VIDEO_HEIGHT as BERITA_BURUK_HEIGHT,
} from "./BeritaBurukBiasExplainer";

import {
  GuggenheimBilbaoExplainer,
  DURATION_IN_FRAMES as GUGGENHEIM_DURATION,
  VIDEO_FPS as GUGGENHEIM_FPS,
  VIDEO_WIDTH as GUGGENHEIM_WIDTH,
  VIDEO_HEIGHT as GUGGENHEIM_HEIGHT,
} from "./GuggenheimBilbaoExplainer";

import {
  MengantukMakanSiangExplainer,
  DURATION_IN_FRAMES as MENGANTUK_MAKAN_DURATION,
  VIDEO_FPS as MENGANTUK_MAKAN_FPS,
  VIDEO_WIDTH as MENGANTUK_MAKAN_WIDTH,
  VIDEO_HEIGHT as MENGANTUK_MAKAN_HEIGHT,
} from "./MengantukMakanSiangExplainer";

import {
  MasjidAgungDemakExplainer,
  DURATION_IN_FRAMES as DEMAK_DURATION,
  VIDEO_FPS as DEMAK_FPS,
  VIDEO_WIDTH as DEMAK_WIDTH,
  VIDEO_HEIGHT as DEMAK_HEIGHT,
} from "./MasjidAgungDemakExplainer";

import {
  KopiParkirMentalAccountingExplainer,
  DURATION_IN_FRAMES as KOPI_PARKIR_DURATION,
  VIDEO_FPS as KOPI_PARKIR_FPS,
  VIDEO_WIDTH as KOPI_PARKIR_WIDTH,
  VIDEO_HEIGHT as KOPI_PARKIR_HEIGHT,
} from "./KopiParkirMentalAccountingExplainer";
import {
  KansaiAirportExplainer,
  DURATION_IN_FRAMES as KANSAI_DURATION,
  VIDEO_FPS as KANSAI_FPS,
  VIDEO_WIDTH as KANSAI_WIDTH,
  VIDEO_HEIGHT as KANSAI_HEIGHT,
} from "./KansaiAirportExplainer";
import {
  LaguLamaNostalgiaExplainer,
  DURATION_IN_FRAMES as LAGU_LAMA_DURATION,
  VIDEO_FPS as LAGU_LAMA_FPS,
  VIDEO_WIDTH as LAGU_LAMA_WIDTH,
  VIDEO_HEIGHT as LAGU_LAMA_HEIGHT,
} from "./LaguLamaNostalgiaExplainer";
import {
  MuseumBankIndonesiaExplainer,
  DURATION_IN_FRAMES as MUSEUM_BI_DURATION,
  VIDEO_FPS as MUSEUM_BI_FPS,
  VIDEO_WIDTH as MUSEUM_BI_WIDTH,
  VIDEO_HEIGHT as MUSEUM_BI_HEIGHT,
} from "./MuseumBankIndonesiaExplainer";
import {
  AkhirPekanCepatExplainer,
  DURATION_IN_FRAMES as AKHIR_PEKAN_DURATION,
  VIDEO_FPS as AKHIR_PEKAN_FPS,
  VIDEO_WIDTH as AKHIR_PEKAN_WIDTH,
  VIDEO_HEIGHT as AKHIR_PEKAN_HEIGHT,
} from "./AkhirPekanCepatExplainer";
import {
  OresundBridgeExplainer,
  DURATION_IN_FRAMES as ORESUND_DURATION,
  VIDEO_FPS as ORESUND_FPS,
  VIDEO_WIDTH as ORESUND_WIDTH,
  VIDEO_HEIGHT as ORESUND_HEIGHT,
} from "./OresundBridgeExplainer";
import {
  ParadoxOfChoiceExplainer,
  DURATION_IN_FRAMES as PARADOX_CHOICE_DURATION,
  VIDEO_FPS as PARADOX_CHOICE_FPS,
  VIDEO_WIDTH as PARADOX_CHOICE_WIDTH,
  VIDEO_HEIGHT as PARADOX_CHOICE_HEIGHT,
} from "./ParadoxOfChoiceExplainer";
import {
  PuraBesakihExplainer,
  DURATION_IN_FRAMES as BESAKIH_DURATION,
  VIDEO_FPS as BESAKIH_FPS,
  VIDEO_WIDTH as BESAKIH_WIDTH,
  VIDEO_HEIGHT as BESAKIH_HEIGHT,
} from "./PuraBesakihExplainer";
import {
  SatuKomentarNegatifExplainer,
  DURATION_IN_FRAMES as KOMENTAR_NEGATIF_DURATION,
  VIDEO_FPS as KOMENTAR_NEGATIF_FPS,
  VIDEO_WIDTH as KOMENTAR_NEGATIF_WIDTH,
  VIDEO_HEIGHT as KOMENTAR_NEGATIF_HEIGHT,
} from "./SatuKomentarNegatifExplainer";
import {
  CandiMuaroJambiExplainer,
  DURATION_IN_FRAMES as MUARO_JAMBI_DURATION,
  VIDEO_FPS as MUARO_JAMBI_FPS,
  VIDEO_WIDTH as MUARO_JAMBI_WIDTH,
  VIDEO_HEIGHT as MUARO_JAMBI_HEIGHT,
} from "./CandiMuaroJambiExplainer";
import {
  UjungLidahLethologicaExplainer,
  DURATION_IN_FRAMES as UJUNG_LIDAH_DURATION,
  VIDEO_FPS as UJUNG_LIDAH_FPS,
  VIDEO_WIDTH as UJUNG_LIDAH_WIDTH,
  VIDEO_HEIGHT as UJUNG_LIDAH_HEIGHT,
} from "./UjungLidahLethologicaExplainer";
import {
  PalaceOfWestminsterExplainer,
  DURATION_IN_FRAMES as WESTMINSTER_DURATION,
  VIDEO_FPS as WESTMINSTER_FPS,
  VIDEO_WIDTH as WESTMINSTER_WIDTH,
  VIDEO_HEIGHT as WESTMINSTER_HEIGHT,
} from "./PalaceOfWestminsterExplainer";
import {
  SuamiDiamPulangKerjaExplainer,
  DURATION_IN_FRAMES as SUAMI_DIAM_DURATION,
  VIDEO_FPS as SUAMI_DIAM_FPS,
  VIDEO_WIDTH as SUAMI_DIAM_WIDTH,
  VIDEO_HEIGHT as SUAMI_DIAM_HEIGHT,
} from "./SuamiDiamPulangKerjaExplainer";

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
        id="MerindingMusikExplainer"
        component={MerindingMusikExplainer}
        durationInFrames={MERINDING_DURATION}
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
        id="SizeWeightIllusionExplainer"
        component={SizeWeightIllusionExplainer}
        durationInFrames={SIZE_WEIGHT_DURATION}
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
        id="JarangUpdateSosmedExplainer"
        component={JarangUpdateSosmedExplainer}
        durationInFrames={JARANG_UPDATE_DURATION}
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
        id="MenguapMenularExplainer"
        component={MenguapMenularExplainer}
        durationInFrames={MENGUAP_DURATION}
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
        id="SimultaneousContrastExplainer"
        component={SimultaneousContrastExplainer}
        durationInFrames={CONTRAST_DURATION}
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
        id="SuamiJarangMengeluhExplainer"
        component={SuamiJarangMengeluhExplainer}
        durationInFrames={SUAMI_MENGELUH_DURATION}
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
        id="FidgetingFokusExplainer"
        component={FidgetingFokusExplainer}
        durationInFrames={FIDGETING_DURATION}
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
        id="StroopEffectExplainer"
        component={StroopEffectExplainer}
        durationInFrames={STROOP_DURATION}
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
        id="MemoriEmosionalIstriExplainer"
        component={MemoriEmosionalIstriExplainer}
        durationInFrames={MEMORI_ISTRI_DURATION}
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
        id="BangunSebelumAlarmExplainer"
        component={BangunSebelumAlarmExplainer}
        durationInFrames={ALARM_DURATION}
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
        id="McGurkEffectExplainer"
        component={McGurkEffectExplainer}
        durationInFrames={MCGURK_DURATION}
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
        id="PertengkaranKecilExplainer"
        component={PertengkaranKecilExplainer}
        durationInFrames={PERTENGKARAN_DURATION}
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
        id="PhantomVibrationExplainer"
        component={PhantomVibrationExplainer}
        durationInFrames={PHANTOM_DURATION}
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
        id="TroxlerFadingExplainer"
        component={TroxlerFadingExplainer}
        durationInFrames={TROXLER_DURATION}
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
        id="SuamiDiamPulangKerjaExplainer"
        component={SuamiDiamPulangKerjaExplainer}
        durationInFrames={SUAMI_DIAM_DURATION}
        fps={SUAMI_DIAM_FPS}
        width={SUAMI_DIAM_WIDTH}
        height={SUAMI_DIAM_HEIGHT}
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
        id="UjungLidahLethologicaExplainer"
        component={UjungLidahLethologicaExplainer}
        durationInFrames={UJUNG_LIDAH_DURATION}
        fps={UJUNG_LIDAH_FPS}
        width={UJUNG_LIDAH_WIDTH}
        height={UJUNG_LIDAH_HEIGHT}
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
        id="SatuKomentarNegatifExplainer"
        component={SatuKomentarNegatifExplainer}
        durationInFrames={KOMENTAR_NEGATIF_DURATION}
        fps={KOMENTAR_NEGATIF_FPS}
        width={KOMENTAR_NEGATIF_WIDTH}
        height={KOMENTAR_NEGATIF_HEIGHT}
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
        id="ParadoxOfChoiceExplainer"
        component={ParadoxOfChoiceExplainer}
        durationInFrames={PARADOX_CHOICE_DURATION}
        fps={PARADOX_CHOICE_FPS}
        width={PARADOX_CHOICE_WIDTH}
        height={PARADOX_CHOICE_HEIGHT}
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
        id="AkhirPekanCepatExplainer"
        component={AkhirPekanCepatExplainer}
        durationInFrames={AKHIR_PEKAN_DURATION}
        fps={AKHIR_PEKAN_FPS}
        width={AKHIR_PEKAN_WIDTH}
        height={AKHIR_PEKAN_HEIGHT}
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
        id="LaguLamaNostalgiaExplainer"
        component={LaguLamaNostalgiaExplainer}
        durationInFrames={LAGU_LAMA_DURATION}
        fps={LAGU_LAMA_FPS}
        width={LAGU_LAMA_WIDTH}
        height={LAGU_LAMA_HEIGHT}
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
        id="KopiParkirMentalAccountingExplainer"
        component={KopiParkirMentalAccountingExplainer}
        durationInFrames={KOPI_PARKIR_DURATION}
        fps={KOPI_PARKIR_FPS}
        width={KOPI_PARKIR_WIDTH}
        height={KOPI_PARKIR_HEIGHT}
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
        id="MengantukMakanSiangExplainer"
        component={MengantukMakanSiangExplainer}
        durationInFrames={MENGANTUK_MAKAN_DURATION}
        fps={MENGANTUK_MAKAN_FPS}
        width={MENGANTUK_MAKAN_WIDTH}
        height={MENGANTUK_MAKAN_HEIGHT}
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
        id="BeritaBurukBiasExplainer"
        component={BeritaBurukBiasExplainer}
        durationInFrames={BERITA_BURUK_DURATION}
        fps={BERITA_BURUK_FPS}
        width={BERITA_BURUK_WIDTH}
        height={BERITA_BURUK_HEIGHT}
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
        id="IdeSaatMandiTidurExplainer"
        component={IdeSaatMandiTidurExplainer}
        durationInFrames={IDE_MANDI_DURATION}
        fps={IDE_MANDI_FPS}
        width={IDE_MANDI_WIDTH}
        height={IDE_MANDI_HEIGHT}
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
        id="DiskonOngkirBiasExplainer"
        component={DiskonOngkirBiasExplainer}
        durationInFrames={DISKON_BIAS_DURATION}
        fps={DISKON_BIAS_FPS}
        width={DISKON_BIAS_WIDTH}
        height={DISKON_BIAS_HEIGHT}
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
        id="SuaraHujanTenangExplainer"
        component={SuaraHujanTenangExplainer}
        durationInFrames={SUARA_HUJAN_DURATION}
        fps={SUARA_HUJAN_FPS}
        width={SUARA_HUJAN_WIDTH}
        height={SUARA_HUJAN_HEIGHT}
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
        id="WaktuMacetExplainer"
        component={WaktuMacetExplainer}
        durationInFrames={WAKTU_MACET_DURATION}
        fps={WAKTU_MACET_FPS}
        width={WAKTU_MACET_WIDTH}
        height={WAKTU_MACET_HEIGHT}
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
        id="LelahDepanLayarExplainer"
        component={LelahDepanLayarExplainer}
        durationInFrames={LELAH_LAYAR_DURATION}
        fps={LELAH_LAYAR_FPS}
        width={LELAH_LAYAR_WIDTH}
        height={LELAH_LAYAR_HEIGHT}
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
        id="KursiTerasMasjidExplainer"
        component={KursiTerasMasjidExplainer}
        durationInFrames={MASJID_MAGHRIB_DURATION}
        fps={MASJID_MAGHRIB_FPS}
        width={MASJID_MAGHRIB_WIDTH}
        height={MASJID_MAGHRIB_HEIGHT}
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
        id="SistemPendidikanNilaiExplainer"
        component={SistemPendidikanNilaiExplainer}
        durationInFrames={PENDIDIKAN_NILAI_DURATION}
        fps={PENDIDIKAN_NILAI_FPS}
        width={PENDIDIKAN_NILAI_WIDTH}
        height={PENDIDIKAN_NILAI_HEIGHT}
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
        id="MenundaMemintaMaafExplainer"
        component={MenundaMemintaMaafExplainer}
        durationInFrames={MENUNDA_MAAF_DURATION}
        fps={MENUNDA_MAAF_FPS}
        width={MENUNDA_MAAF_WIDTH}
        height={MENUNDA_MAAF_HEIGHT}
      />
      <Composition
        id="OlehOlehPulangKerjaExplainer"
        component={OlehOlehPulangKerjaExplainer}
        durationInFrames={OLEH_OLEH_DURATION}
        fps={OLEH_OLEH_FPS}
        width={OLEH_OLEH_WIDTH}
        height={OLEH_OLEH_HEIGHT}
      />
      <Composition
        id="ProyekTrotoarAkhirTahunExplainer"
        component={ProyekTrotoarAkhirTahunExplainer}
        durationInFrames={TROTOAR_AKHIR_DURATION}
        fps={TROTOAR_AKHIR_FPS}
        width={TROTOAR_AKHIR_WIDTH}
        height={TROTOAR_AKHIR_HEIGHT}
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
        id="HargaDiriPekerjaanExplainer"
        component={HargaDiriPekerjaanExplainer}
        durationInFrames={HARGA_DIRI_DURATION}
        fps={HARGA_DIRI_FPS}
        width={HARGA_DIRI_WIDTH}
        height={HARGA_DIRI_HEIGHT}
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
        id="MesinJahitSarjanaExplainer"
        component={MesinJahitSarjanaExplainer}
        durationInFrames={MESIN_JAHIT_DURATION}
        fps={MESIN_JAHIT_FPS}
        width={MESIN_JAHIT_WIDTH}
        height={MESIN_JAHIT_HEIGHT}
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
        id="BantuanSimbolisExplainer"
        component={BantuanSimbolisExplainer}
        durationInFrames={BANTUAN_SIMBOLIS_DURATION}
        fps={BANTUAN_SIMBOLIS_FPS}
        width={BANTUAN_SIMBOLIS_WIDTH}
        height={BANTUAN_SIMBOLIS_HEIGHT}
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
        id="MaafTerimaKasihExplainer"
        component={MaafTerimaKasihExplainer}
        durationInFrames={MAAF_TK_DURATION}
        fps={MAAF_TK_FPS}
        width={MAAF_TK_WIDTH}
        height={MAAF_TK_HEIGHT}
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
        id="TehPosSubuhExplainer"
        component={TehPosSubuhExplainer}
        durationInFrames={TEH_POS_DURATION}
        fps={TEH_POS_FPS}
        width={TEH_POS_WIDTH}
        height={TEH_POS_HEIGHT}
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
        id="RapatAnggaranKajianExplainer"
        component={RapatAnggaranKajianExplainer}
        durationInFrames={RAPAT_ANGGARAN_DURATION}
        fps={RAPAT_ANGGARAN_FPS}
        width={RAPAT_ANGGARAN_WIDTH}
        height={RAPAT_ANGGARAN_HEIGHT}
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
        id="TakutBiasaSajaExplainer"
        component={TakutBiasaSajaExplainer}
        durationInFrames={TAKUT_BIASA_DURATION}
        fps={TAKUT_BIASA_FPS}
        width={TAKUT_BIASA_WIDTH}
        height={TAKUT_BIASA_HEIGHT}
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
        id="DorongMotorHujanExplainer"
        component={DorongMotorHujanExplainer}
        durationInFrames={DORONG_MOTOR_DURATION}
        fps={DORONG_MOTOR_FPS}
        width={DORONG_MOTOR_WIDTH}
        height={DORONG_MOTOR_HEIGHT}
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
        id="SpandukSampahExplainer"
        component={SpandukSampahExplainer}
        durationInFrames={SPANDUK_SAMPAH_DURATION}
        fps={SPANDUK_SAMPAH_FPS}
        width={SPANDUK_SAMPAH_WIDTH}
        height={SPANDUK_SAMPAH_HEIGHT}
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
        id="MelepaskanLuarKendaliExplainer"
        component={MelepaskanLuarKendaliExplainer}
        durationInFrames={LUAR_KENDALI_DURATION}
        fps={LUAR_KENDALI_FPS}
        width={LUAR_KENDALI_WIDTH}
        height={LUAR_KENDALI_HEIGHT}
      />
      <Composition
        id="KursiTungguPuskesmasExplainer"
        component={KursiTungguPuskesmasExplainer}
        durationInFrames={PUSKESMAS_DURATION}
        fps={PUSKESMAS_FPS}
        width={PUSKESMAS_WIDTH}
        height={PUSKESMAS_HEIGHT}
      />
      <Composition
        id="HargaNaikUpahDiamExplainer"
        component={HargaNaikUpahDiamExplainer}
        durationInFrames={HARGA_NAIK_DURATION}
        fps={HARGA_NAIK_FPS}
        width={HARGA_NAIK_WIDTH}
        height={HARGA_NAIK_HEIGHT}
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
        id="LupaKemenanganKecilExplainer"
        component={LupaKemenanganKecilExplainer}
        durationInFrames={KEMENANGAN_KECIL_DURATION}
        fps={KEMENANGAN_KECIL_FPS}
        width={KEMENANGAN_KECIL_WIDTH}
        height={KEMENANGAN_KECIL_HEIGHT}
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
        id="JatahPenjagaMalamExplainer"
        component={JatahPenjagaMalamExplainer}
        durationInFrames={JATAH_PENJAGA_DURATION}
        fps={JATAH_PENJAGA_FPS}
        width={JATAH_PENJAGA_WIDTH}
        height={JATAH_PENJAGA_HEIGHT}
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
        id="JalanDisulapPejabatExplainer"
        component={JalanDisulapPejabatExplainer}
        durationInFrames={JALAN_DISULAP_DURATION}
        fps={JALAN_DISULAP_FPS}
        width={JALAN_DISULAP_WIDTH}
        height={JALAN_DISULAP_HEIGHT}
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
        id="BerdamaiTemanMenjauhExplainer"
        component={BerdamaiTemanMenjauhExplainer}
        durationInFrames={BERDAMAI_TEMAN_DURATION}
        fps={BERDAMAI_TEMAN_FPS}
        width={BERDAMAI_TEMAN_WIDTH}
        height={BERDAMAI_TEMAN_HEIGHT}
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
        id="BelSepedaJajananExplainer"
        component={BelSepedaJajananExplainer}
        durationInFrames={BEL_SEPEDA_DURATION}
        fps={BEL_SEPEDA_FPS}
        width={BEL_SEPEDA_WIDTH}
        height={BEL_SEPEDA_HEIGHT}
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
        id="FotokopiKtpExplainer"
        component={FotokopiKtpExplainer}
        durationInFrames={FOTOKOPI_KTP_DURATION}
        fps={FOTOKOPI_KTP_FPS}
        width={FOTOKOPI_KTP_WIDTH}
        height={FOTOKOPI_KTP_HEIGHT}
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
        id="MenghakimiDiriSendiriExplainer"
        component={MenghakimiDiriSendiriExplainer}
        durationInFrames={MENGHAKIMI_DIRI_DURATION}
        fps={MENGHAKIMI_DIRI_FPS}
        width={MENGHAKIMI_DIRI_WIDTH}
        height={MENGHAKIMI_DIRI_HEIGHT}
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
        id="TimbanganPasarExplainer"
        component={TimbanganPasarExplainer}
        durationInFrames={TIMBANGAN_PASAR_DURATION}
        fps={TIMBANGAN_PASAR_FPS}
        width={TIMBANGAN_PASAR_WIDTH}
        height={TIMBANGAN_PASAR_HEIGHT}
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
        id="FasilitasCantikBrosurExplainer"
        component={FasilitasCantikBrosurExplainer}
        durationInFrames={FASILITAS_BROSUR_DURATION}
        fps={FASILITAS_BROSUR_FPS}
        width={FASILITAS_BROSUR_WIDTH}
        height={FASILITAS_BROSUR_HEIGHT}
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
        id="AturanTajamKeBawahExplainer"
        component={AturanTajamKeBawahExplainer}
        durationInFrames={ATURAN_TAJAM_DURATION}
        fps={ATURAN_TAJAM_FPS}
        width={ATURAN_TAJAM_WIDTH}
        height={ATURAN_TAJAM_HEIGHT}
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
        id="SpandukJanjiPintuKantorExplainer"
        component={SpandukJanjiPintuKantorExplainer}
        durationInFrames={SPANDUK_PINTU_DURATION}
        fps={SPANDUK_PINTU_FPS}
        width={SPANDUK_PINTU_WIDTH}
        height={SPANDUK_PINTU_HEIGHT}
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
        id="PajakTepatLayananTerlambatExplainer"
        component={PajakTepatLayananTerlambatExplainer}
        durationInFrames={PAJAK_LAYANAN_DURATION}
        fps={PAJAK_LAYANAN_FPS}
        width={PAJAK_LAYANAN_WIDTH}
        height={PAJAK_LAYANAN_HEIGHT}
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
        id="HarusTerlihatBaikExplainer"
        component={HarusTerlihatBaikExplainer}
        durationInFrames={HARUS_BAIK_DURATION}
        fps={HARUS_BAIK_FPS}
        width={HARUS_BAIK_WIDTH}
        height={HARUS_BAIK_HEIGHT}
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
        id="SeniMenerimaPerjuanganExplainer"
        component={SeniMenerimaPerjuanganExplainer}
        durationInFrames={SENI_PERJUANGAN_DURATION}
        fps={SENI_PERJUANGAN_FPS}
        width={SENI_PERJUANGAN_WIDTH}
        height={SENI_PERJUANGAN_HEIGHT}
      />
      <Composition
        id="KalahSebelumMulaiExplainer"
        component={KalahSebelumMulaiExplainer}
        durationInFrames={KALAH_MULAI_DURATION}
        fps={KALAH_MULAI_FPS}
        width={KALAH_MULAI_WIDTH}
        height={KALAH_MULAI_HEIGHT}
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
        id="NantiKalauSudahKayaExplainer"
        component={NantiKalauSudahKayaExplainer}
        durationInFrames={NANTI_KAYA_DURATION}
        fps={NANTI_KAYA_FPS}
        width={NANTI_KAYA_WIDTH}
        height={NANTI_KAYA_HEIGHT}
      />
      <Composition
        id="ObrolanTerasPagiExplainer"
        component={ObrolanTerasPagiExplainer}
        durationInFrames={OBROLAN_TERAS_DURATION}
        fps={OBROLAN_TERAS_FPS}
        width={OBROLAN_TERAS_WIDTH}
        height={OBROLAN_TERAS_HEIGHT}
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
        id="KursiKosongTransportasiExplainer"
        component={KursiKosongTransportasiExplainer}
        durationInFrames={KURSI_KOSONG_DURATION}
        fps={KURSI_KOSONG_FPS}
        width={KURSI_KOSONG_WIDTH}
        height={KURSI_KOSONG_HEIGHT}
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
        id="NungguAmanExplainer"
        component={NungguAmanExplainer}
        durationInFrames={NUNGGU_AMAN_DURATION}
        fps={NUNGGU_AMAN_FPS}
        width={NUNGGU_AMAN_WIDTH}
        height={NUNGGU_AMAN_HEIGHT}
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
        id="SeniBerkataCukupExplainer"
        component={SeniBerkataCukupExplainer}
        durationInFrames={SENI_CUKUP_DURATION}
        fps={SENI_CUKUP_FPS}
        width={SENI_CUKUP_WIDTH}
        height={SENI_CUKUP_HEIGHT}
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
        id="HujanWarungKopiExplainer"
        component={HujanWarungKopiExplainer}
        durationInFrames={HUJAN_WARUNG_DURATION}
        fps={HUJAN_WARUNG_FPS}
        width={HUJAN_WARUNG_WIDTH}
        height={HUJAN_WARUNG_HEIGHT}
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
        id="GajiNaikTenangHilangExplainer"
        component={GajiNaikTenangHilangExplainer}
        durationInFrames={GAJI_NAIK_DURATION}
        fps={GAJI_NAIK_FPS}
        width={GAJI_NAIK_WIDTH}
        height={GAJI_NAIK_HEIGHT}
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
        id="TempatPulangDiriExplainer"
        component={TempatPulangDiriExplainer}
        durationInFrames={TEMPAT_PULANG_DURATION}
        fps={TEMPAT_PULANG_FPS}
        width={TEMPAT_PULANG_WIDTH}
        height={TEMPAT_PULANG_HEIGHT}
      />
      <Composition
        id="KelelahanTakTerlihatExplainer"
        component={KelelahanTakTerlihatExplainer}
        durationInFrames={KELELAHAN_DURATION}
        fps={KELELAHAN_FPS}
        width={KELELAHAN_WIDTH}
        height={KELELAHAN_HEIGHT}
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
        id="SeniBerdamaiExplainer"
        component={SeniBerdamaiExplainer}
        durationInFrames={SENI_BERDAMAI_DURATION}
        fps={SENI_BERDAMAI_FPS}
        width={SENI_BERDAMAI_WIDTH}
        height={SENI_BERDAMAI_HEIGHT}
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
        id="HalBiasaExplainer"
        component={HalBiasaExplainer}
        durationInFrames={HAL_BIASA_DURATION}
        fps={HAL_BIASA_FPS}
        width={HAL_BIASA_WIDTH}
        height={HAL_BIASA_HEIGHT}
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
        id="OrangTuaSakitExplainer"
        component={OrangTuaSakitExplainer}
        durationInFrames={ORANG_TUA_SAKIT_DURATION}
        fps={ORANG_TUA_SAKIT_FPS}
        width={ORANG_TUA_SAKIT_WIDTH}
        height={ORANG_TUA_SAKIT_HEIGHT}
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
        id="NungguViralExplainer"
        component={NungguViralExplainer}
        durationInFrames={NUNGGU_VIRAL_DURATION}
        fps={NUNGGU_VIRAL_FPS}
        width={NUNGGU_VIRAL_WIDTH}
        height={NUNGGU_VIRAL_HEIGHT}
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
        id="KalahCepatExplainer"
        component={KalahCepatExplainer}
        durationInFrames={KALAH_CEPAT_DURATION}
        fps={KALAH_CEPAT_FPS}
        width={KALAH_CEPAT_WIDTH}
        height={KALAH_CEPAT_HEIGHT}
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
        id="WaktuDewasaExplainer"
        component={WaktuDewasaExplainer}
        durationInFrames={WAKTU_DEWASA_DURATION}
        fps={WAKTU_DEWASA_FPS}
        width={WAKTU_DEWASA_WIDTH}
        height={WAKTU_DEWASA_HEIGHT}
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
        id="PosRondaExplainer"
        component={PosRondaExplainer}
        durationInFrames={POS_RONDA_DURATION}
        fps={POS_RONDA_FPS}
        width={POS_RONDA_WIDTH}
        height={POS_RONDA_HEIGHT}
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
        id="SimulasiDuaNegeriExplainer"
        component={SimulasiDuaNegeriExplainer}
        durationInFrames={SIMULASI_DURATION}
        fps={SIMULASI_FPS}
        width={SIMULASI_WIDTH}
        height={SIMULASI_HEIGHT}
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
        id="LampuMerahExplainer"
        component={LampuMerahExplainer}
        durationInFrames={LAMPU_MERAH_DURATION}
        fps={LAMPU_MERAH_FPS}
        width={LAMPU_MERAH_WIDTH}
        height={LAMPU_MERAH_HEIGHT}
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
        id="HajatanKampungExplainer"
        component={HajatanKampungExplainer}
        durationInFrames={HAJATAN_DURATION}
        fps={HAJATAN_FPS}
        width={HAJATAN_WIDTH}
        height={HAJATAN_HEIGHT}
      />
      <Composition
        id="KebaikanWarungExplainer"
        component={KebaikanWarungExplainer}
        durationInFrames={WARUNG_DURATION}
        fps={WARUNG_FPS}
        width={WARUNG_WIDTH}
        height={WARUNG_HEIGHT}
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
        id="SarjanaMartabakExplainer"
        component={SarjanaMartabakExplainer}
        durationInFrames={MARTABAK_DURATION}
        fps={MARTABAK_FPS}
        width={MARTABAK_WIDTH}
        height={MARTABAK_HEIGHT}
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
        id="BentengDedaunExplainer"
        component={BentengDedaunExplainer}
        durationInFrames={BENTENG_DEDAUN_DURATION}
        fps={BENTENG_DEDAUN_FPS}
        width={BENTENG_DEDAUN_WIDTH}
        height={BENTENG_DEDAUN_HEIGHT}
      />
      <Composition
        id="DedaunTest10s"
        component={DedaunTest10s}
        durationInFrames={DEDAUN_DURATION}
        fps={DEDAUN_FPS}
        width={DEDAUN_WIDTH}
        height={DEDAUN_HEIGHT}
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
