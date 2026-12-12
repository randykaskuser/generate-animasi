import React from "react";
import { Composition } from "remotion";
import {
  AkhirPekanCepatExplainer,
  DURATION_IN_FRAMES as AKHIR_PEKAN_DURATION,
  VIDEO_FPS as AKHIR_PEKAN_FPS,
  VIDEO_WIDTH as AKHIR_PEKAN_WIDTH,
  VIDEO_HEIGHT as AKHIR_PEKAN_HEIGHT,
} from "./AkhirPekanCepatExplainer";
import {
  AturanTajamKeBawahExplainer,
  DURATION_IN_FRAMES as ATURAN_TAJAM_DURATION,
  VIDEO_FPS as ATURAN_TAJAM_FPS,
  VIDEO_WIDTH as ATURAN_TAJAM_WIDTH,
  VIDEO_HEIGHT as ATURAN_TAJAM_HEIGHT,
} from "./AturanTajamKeBawahExplainer";
import { BangunSebelumAlarmExplainer, DURATION_IN_FRAMES as ALARM_DURATION } from "./BangunSebelumAlarmExplainer";
import {
  BantuanSimbolisExplainer,
  DURATION_IN_FRAMES as BANTUAN_SIMBOLIS_DURATION,
  VIDEO_FPS as BANTUAN_SIMBOLIS_FPS,
  VIDEO_WIDTH as BANTUAN_SIMBOLIS_WIDTH,
  VIDEO_HEIGHT as BANTUAN_SIMBOLIS_HEIGHT,
} from "./BantuanSimbolisExplainer";
import {
  BelSepedaJajananExplainer,
  DURATION_IN_FRAMES as BEL_SEPEDA_DURATION,
  VIDEO_FPS as BEL_SEPEDA_FPS,
  VIDEO_WIDTH as BEL_SEPEDA_WIDTH,
  VIDEO_HEIGHT as BEL_SEPEDA_HEIGHT,
} from "./BelSepedaJajananExplainer";
import {
  BentengDedaunExplainer,
  DURATION_IN_FRAMES as BENTENG_DEDAUN_DURATION,
  VIDEO_FPS as BENTENG_DEDAUN_FPS,
  VIDEO_WIDTH as BENTENG_DEDAUN_WIDTH,
  VIDEO_HEIGHT as BENTENG_DEDAUN_HEIGHT,
} from "./BentengDedaunExplainer";
import {
  BerdamaiTemanMenjauhExplainer,
  DURATION_IN_FRAMES as BERDAMAI_TEMAN_DURATION,
  VIDEO_FPS as BERDAMAI_TEMAN_FPS,
  VIDEO_WIDTH as BERDAMAI_TEMAN_WIDTH,
  VIDEO_HEIGHT as BERDAMAI_TEMAN_HEIGHT,
} from "./BerdamaiTemanMenjauhExplainer";
import {
  BeritaBurukBiasExplainer,
  DURATION_IN_FRAMES as BERITA_BURUK_DURATION,
  VIDEO_FPS as BERITA_BURUK_FPS,
  VIDEO_WIDTH as BERITA_BURUK_WIDTH,
  VIDEO_HEIGHT as BERITA_BURUK_HEIGHT,
} from "./BeritaBurukBiasExplainer";
import {
  DedaunTest10s,
  DURATION_IN_FRAMES as DEDAUN_DURATION,
  VIDEO_FPS as DEDAUN_FPS,
  VIDEO_WIDTH as DEDAUN_WIDTH,
  VIDEO_HEIGHT as DEDAUN_HEIGHT,
} from "./DedaunTest10s";
import {
  DiskonOngkirBiasExplainer,
  DURATION_IN_FRAMES as DISKON_BIAS_DURATION,
  VIDEO_FPS as DISKON_BIAS_FPS,
  VIDEO_WIDTH as DISKON_BIAS_WIDTH,
  VIDEO_HEIGHT as DISKON_BIAS_HEIGHT,
} from "./DiskonOngkirBiasExplainer";
import {
  DorongMotorHujanExplainer,
  DURATION_IN_FRAMES as DORONG_MOTOR_DURATION,
  VIDEO_FPS as DORONG_MOTOR_FPS,
  VIDEO_WIDTH as DORONG_MOTOR_WIDTH,
  VIDEO_HEIGHT as DORONG_MOTOR_HEIGHT,
} from "./DorongMotorHujanExplainer";
import {
  FasilitasCantikBrosurExplainer,
  DURATION_IN_FRAMES as FASILITAS_BROSUR_DURATION,
  VIDEO_FPS as FASILITAS_BROSUR_FPS,
  VIDEO_WIDTH as FASILITAS_BROSUR_WIDTH,
  VIDEO_HEIGHT as FASILITAS_BROSUR_HEIGHT,
} from "./FasilitasCantikBrosurExplainer";
import { FidgetingFokusExplainer, DURATION_IN_FRAMES as FIDGETING_DURATION } from "./FidgetingFokusExplainer";
import {
  FotokopiKtpExplainer,
  DURATION_IN_FRAMES as FOTOKOPI_KTP_DURATION,
  VIDEO_FPS as FOTOKOPI_KTP_FPS,
  VIDEO_WIDTH as FOTOKOPI_KTP_WIDTH,
  VIDEO_HEIGHT as FOTOKOPI_KTP_HEIGHT,
} from "./FotokopiKtpExplainer";
import {
  GajiNaikTenangHilangExplainer,
  DURATION_IN_FRAMES as GAJI_NAIK_DURATION,
  VIDEO_FPS as GAJI_NAIK_FPS,
  VIDEO_WIDTH as GAJI_NAIK_WIDTH,
  VIDEO_HEIGHT as GAJI_NAIK_HEIGHT,
} from "./GajiNaikTenangHilangExplainer";
import {
  HajatanKampungExplainer,
  DURATION_IN_FRAMES as HAJATAN_DURATION,
  VIDEO_FPS as HAJATAN_FPS,
  VIDEO_WIDTH as HAJATAN_WIDTH,
  VIDEO_HEIGHT as HAJATAN_HEIGHT,
} from "./HajatanKampungExplainer";
import {
  HalBiasaExplainer,
  DURATION_IN_FRAMES as HAL_BIASA_DURATION,
  VIDEO_FPS as HAL_BIASA_FPS,
  VIDEO_WIDTH as HAL_BIASA_WIDTH,
  VIDEO_HEIGHT as HAL_BIASA_HEIGHT,
} from "./HalBiasaExplainer";
import {
  HargaDiriPekerjaanExplainer,
  DURATION_IN_FRAMES as HARGA_DIRI_DURATION,
  VIDEO_FPS as HARGA_DIRI_FPS,
  VIDEO_WIDTH as HARGA_DIRI_WIDTH,
  VIDEO_HEIGHT as HARGA_DIRI_HEIGHT,
} from "./HargaDiriPekerjaanExplainer";
import {
  HargaNaikUpahDiamExplainer,
  DURATION_IN_FRAMES as HARGA_NAIK_DURATION,
  VIDEO_FPS as HARGA_NAIK_FPS,
  VIDEO_WIDTH as HARGA_NAIK_WIDTH,
  VIDEO_HEIGHT as HARGA_NAIK_HEIGHT,
} from "./HargaNaikUpahDiamExplainer";
import {
  HarusTerlihatBaikExplainer,
  DURATION_IN_FRAMES as HARUS_BAIK_DURATION,
  VIDEO_FPS as HARUS_BAIK_FPS,
  VIDEO_WIDTH as HARUS_BAIK_WIDTH,
  VIDEO_HEIGHT as HARUS_BAIK_HEIGHT,
} from "./HarusTerlihatBaikExplainer";
import {
  HujanWarungKopiExplainer,
  DURATION_IN_FRAMES as HUJAN_WARUNG_DURATION,
  VIDEO_FPS as HUJAN_WARUNG_FPS,
  VIDEO_WIDTH as HUJAN_WARUNG_WIDTH,
  VIDEO_HEIGHT as HUJAN_WARUNG_HEIGHT,
} from "./HujanWarungKopiExplainer";
import {
  IdeSaatMandiTidurExplainer,
  DURATION_IN_FRAMES as IDE_MANDI_DURATION,
  VIDEO_FPS as IDE_MANDI_FPS,
  VIDEO_WIDTH as IDE_MANDI_WIDTH,
  VIDEO_HEIGHT as IDE_MANDI_HEIGHT,
} from "./IdeSaatMandiTidurExplainer";
import {
  JalanDisulapPejabatExplainer,
  DURATION_IN_FRAMES as JALAN_DISULAP_DURATION,
  VIDEO_FPS as JALAN_DISULAP_FPS,
  VIDEO_WIDTH as JALAN_DISULAP_WIDTH,
  VIDEO_HEIGHT as JALAN_DISULAP_HEIGHT,
} from "./JalanDisulapPejabatExplainer";
import { JarangUpdateSosmedExplainer, DURATION_IN_FRAMES as JARANG_UPDATE_DURATION } from "./JarangUpdateSosmedExplainer";
import {
  JatahPenjagaMalamExplainer,
  DURATION_IN_FRAMES as JATAH_PENJAGA_DURATION,
  VIDEO_FPS as JATAH_PENJAGA_FPS,
  VIDEO_WIDTH as JATAH_PENJAGA_WIDTH,
  VIDEO_HEIGHT as JATAH_PENJAGA_HEIGHT,
} from "./JatahPenjagaMalamExplainer";
import {
  KalahCepatExplainer,
  DURATION_IN_FRAMES as KALAH_CEPAT_DURATION,
  VIDEO_FPS as KALAH_CEPAT_FPS,
  VIDEO_WIDTH as KALAH_CEPAT_WIDTH,
  VIDEO_HEIGHT as KALAH_CEPAT_HEIGHT,
} from "./KalahCepatExplainer";
import {
  KalahSebelumMulaiExplainer,
  DURATION_IN_FRAMES as KALAH_MULAI_DURATION,
  VIDEO_FPS as KALAH_MULAI_FPS,
  VIDEO_WIDTH as KALAH_MULAI_WIDTH,
  VIDEO_HEIGHT as KALAH_MULAI_HEIGHT,
} from "./KalahSebelumMulaiExplainer";
import {
  KebaikanWarungExplainer,
  DURATION_IN_FRAMES as WARUNG_DURATION,
  VIDEO_FPS as WARUNG_FPS,
  VIDEO_WIDTH as WARUNG_WIDTH,
  VIDEO_HEIGHT as WARUNG_HEIGHT,
} from "./KebaikanWarungExplainer";
import {
  KelelahanTakTerlihatExplainer,
  DURATION_IN_FRAMES as KELELAHAN_DURATION,
  VIDEO_FPS as KELELAHAN_FPS,
  VIDEO_WIDTH as KELELAHAN_WIDTH,
  VIDEO_HEIGHT as KELELAHAN_HEIGHT,
} from "./KelelahanTakTerlihatExplainer";
import {
  KopiParkirMentalAccountingExplainer,
  DURATION_IN_FRAMES as KOPI_PARKIR_DURATION,
  VIDEO_FPS as KOPI_PARKIR_FPS,
  VIDEO_WIDTH as KOPI_PARKIR_WIDTH,
  VIDEO_HEIGHT as KOPI_PARKIR_HEIGHT,
} from "./KopiParkirMentalAccountingExplainer";
import {
  KursiKosongTransportasiExplainer,
  DURATION_IN_FRAMES as KURSI_KOSONG_DURATION,
  VIDEO_FPS as KURSI_KOSONG_FPS,
  VIDEO_WIDTH as KURSI_KOSONG_WIDTH,
  VIDEO_HEIGHT as KURSI_KOSONG_HEIGHT,
} from "./KursiKosongTransportasiExplainer";
import {
  KursiTerasMasjidExplainer,
  DURATION_IN_FRAMES as MASJID_MAGHRIB_DURATION,
  VIDEO_FPS as MASJID_MAGHRIB_FPS,
  VIDEO_WIDTH as MASJID_MAGHRIB_WIDTH,
  VIDEO_HEIGHT as MASJID_MAGHRIB_HEIGHT,
} from "./KursiTerasMasjidExplainer";
import {
  KursiTungguPuskesmasExplainer,
  DURATION_IN_FRAMES as PUSKESMAS_DURATION,
  VIDEO_FPS as PUSKESMAS_FPS,
  VIDEO_WIDTH as PUSKESMAS_WIDTH,
  VIDEO_HEIGHT as PUSKESMAS_HEIGHT,
} from "./KursiTungguPuskesmasExplainer";
import {
  LaguLamaNostalgiaExplainer,
  DURATION_IN_FRAMES as LAGU_LAMA_DURATION,
  VIDEO_FPS as LAGU_LAMA_FPS,
  VIDEO_WIDTH as LAGU_LAMA_WIDTH,
  VIDEO_HEIGHT as LAGU_LAMA_HEIGHT,
} from "./LaguLamaNostalgiaExplainer";
import {
  LampuMerahExplainer,
  DURATION_IN_FRAMES as LAMPU_MERAH_DURATION,
  VIDEO_FPS as LAMPU_MERAH_FPS,
  VIDEO_WIDTH as LAMPU_MERAH_WIDTH,
  VIDEO_HEIGHT as LAMPU_MERAH_HEIGHT,
} from "./LampuMerahExplainer";
import {
  LelahDepanLayarExplainer,
  DURATION_IN_FRAMES as LELAH_LAYAR_DURATION,
  VIDEO_FPS as LELAH_LAYAR_FPS,
  VIDEO_WIDTH as LELAH_LAYAR_WIDTH,
  VIDEO_HEIGHT as LELAH_LAYAR_HEIGHT,
} from "./LelahDepanLayarExplainer";
import {
  LupaKemenanganKecilExplainer,
  DURATION_IN_FRAMES as KEMENANGAN_KECIL_DURATION,
  VIDEO_FPS as KEMENANGAN_KECIL_FPS,
  VIDEO_WIDTH as KEMENANGAN_KECIL_WIDTH,
  VIDEO_HEIGHT as KEMENANGAN_KECIL_HEIGHT,
} from "./LupaKemenanganKecilExplainer";
import {
  MaafTerimaKasihExplainer,
  DURATION_IN_FRAMES as MAAF_TK_DURATION,
  VIDEO_FPS as MAAF_TK_FPS,
  VIDEO_WIDTH as MAAF_TK_WIDTH,
  VIDEO_HEIGHT as MAAF_TK_HEIGHT,
} from "./MaafTerimaKasihExplainer";
import { McGurkEffectExplainer, DURATION_IN_FRAMES as MCGURK_DURATION } from "./McGurkEffectExplainer";
import {
  MelepaskanLuarKendaliExplainer,
  DURATION_IN_FRAMES as LUAR_KENDALI_DURATION,
  VIDEO_FPS as LUAR_KENDALI_FPS,
  VIDEO_WIDTH as LUAR_KENDALI_WIDTH,
  VIDEO_HEIGHT as LUAR_KENDALI_HEIGHT,
} from "./MelepaskanLuarKendaliExplainer";
import { MemoriEmosionalIstriExplainer, DURATION_IN_FRAMES as MEMORI_ISTRI_DURATION } from "./MemoriEmosionalIstriExplainer";
import {
  MengantukMakanSiangExplainer,
  DURATION_IN_FRAMES as MENGANTUK_MAKAN_DURATION,
  VIDEO_FPS as MENGANTUK_MAKAN_FPS,
  VIDEO_WIDTH as MENGANTUK_MAKAN_WIDTH,
  VIDEO_HEIGHT as MENGANTUK_MAKAN_HEIGHT,
} from "./MengantukMakanSiangExplainer";
import {
  MenghakimiDiriSendiriExplainer,
  DURATION_IN_FRAMES as MENGHAKIMI_DIRI_DURATION,
  VIDEO_FPS as MENGHAKIMI_DIRI_FPS,
  VIDEO_WIDTH as MENGHAKIMI_DIRI_WIDTH,
  VIDEO_HEIGHT as MENGHAKIMI_DIRI_HEIGHT,
} from "./MenghakimiDiriSendiriExplainer";
import { MenguapMenularExplainer, DURATION_IN_FRAMES as MENGUAP_DURATION } from "./MenguapMenularExplainer";
import {
  MenundaMemintaMaafExplainer,
  DURATION_IN_FRAMES as MENUNDA_MAAF_DURATION,
  VIDEO_FPS as MENUNDA_MAAF_FPS,
  VIDEO_WIDTH as MENUNDA_MAAF_WIDTH,
  VIDEO_HEIGHT as MENUNDA_MAAF_HEIGHT,
} from "./MenundaMemintaMaafExplainer";
import { MerindingMusikExplainer, DURATION_IN_FRAMES as MERINDING_DURATION } from "./MerindingMusikExplainer";
import {
  MesinJahitSarjanaExplainer,
  DURATION_IN_FRAMES as MESIN_JAHIT_DURATION,
  VIDEO_FPS as MESIN_JAHIT_FPS,
  VIDEO_WIDTH as MESIN_JAHIT_WIDTH,
  VIDEO_HEIGHT as MESIN_JAHIT_HEIGHT,
} from "./MesinJahitSarjanaExplainer";
import {
  NantiKalauSudahKayaExplainer,
  DURATION_IN_FRAMES as NANTI_KAYA_DURATION,
  VIDEO_FPS as NANTI_KAYA_FPS,
  VIDEO_WIDTH as NANTI_KAYA_WIDTH,
  VIDEO_HEIGHT as NANTI_KAYA_HEIGHT,
} from "./NantiKalauSudahKayaExplainer";
import {
  NungguAmanExplainer,
  DURATION_IN_FRAMES as NUNGGU_AMAN_DURATION,
  VIDEO_FPS as NUNGGU_AMAN_FPS,
  VIDEO_WIDTH as NUNGGU_AMAN_WIDTH,
  VIDEO_HEIGHT as NUNGGU_AMAN_HEIGHT,
} from "./NungguAmanExplainer";
import {
  NungguViralExplainer,
  DURATION_IN_FRAMES as NUNGGU_VIRAL_DURATION,
  VIDEO_FPS as NUNGGU_VIRAL_FPS,
  VIDEO_WIDTH as NUNGGU_VIRAL_WIDTH,
  VIDEO_HEIGHT as NUNGGU_VIRAL_HEIGHT,
} from "./NungguViralExplainer";
import {
  ObrolanTerasPagiExplainer,
  DURATION_IN_FRAMES as OBROLAN_TERAS_DURATION,
  VIDEO_FPS as OBROLAN_TERAS_FPS,
  VIDEO_WIDTH as OBROLAN_TERAS_WIDTH,
  VIDEO_HEIGHT as OBROLAN_TERAS_HEIGHT,
} from "./ObrolanTerasPagiExplainer";
import {
  OlehOlehPulangKerjaExplainer,
  DURATION_IN_FRAMES as OLEH_OLEH_DURATION,
  VIDEO_FPS as OLEH_OLEH_FPS,
  VIDEO_WIDTH as OLEH_OLEH_WIDTH,
  VIDEO_HEIGHT as OLEH_OLEH_HEIGHT,
} from "./OlehOlehPulangKerjaExplainer";
import {
  OrangTuaSakitExplainer,
  DURATION_IN_FRAMES as ORANG_TUA_SAKIT_DURATION,
  VIDEO_FPS as ORANG_TUA_SAKIT_FPS,
  VIDEO_WIDTH as ORANG_TUA_SAKIT_WIDTH,
  VIDEO_HEIGHT as ORANG_TUA_SAKIT_HEIGHT,
} from "./OrangTuaSakitExplainer";
import {
  PajakTepatLayananTerlambatExplainer,
  DURATION_IN_FRAMES as PAJAK_LAYANAN_DURATION,
  VIDEO_FPS as PAJAK_LAYANAN_FPS,
  VIDEO_WIDTH as PAJAK_LAYANAN_WIDTH,
  VIDEO_HEIGHT as PAJAK_LAYANAN_HEIGHT,
} from "./PajakTepatLayananTerlambatExplainer";
import {
  ParadoxOfChoiceExplainer,
  DURATION_IN_FRAMES as PARADOX_CHOICE_DURATION,
  VIDEO_FPS as PARADOX_CHOICE_FPS,
  VIDEO_WIDTH as PARADOX_CHOICE_WIDTH,
  VIDEO_HEIGHT as PARADOX_CHOICE_HEIGHT,
} from "./ParadoxOfChoiceExplainer";
import { PertengkaranKecilExplainer, DURATION_IN_FRAMES as PERTENGKARAN_DURATION } from "./PertengkaranKecilExplainer";
import { PhantomVibrationExplainer, DURATION_IN_FRAMES as PHANTOM_DURATION } from "./PhantomVibrationExplainer";
import {
  PosRondaExplainer,
  DURATION_IN_FRAMES as POS_RONDA_DURATION,
  VIDEO_FPS as POS_RONDA_FPS,
  VIDEO_WIDTH as POS_RONDA_WIDTH,
  VIDEO_HEIGHT as POS_RONDA_HEIGHT,
} from "./PosRondaExplainer";
import {
  ProyekTrotoarAkhirTahunExplainer,
  DURATION_IN_FRAMES as TROTOAR_AKHIR_DURATION,
  VIDEO_FPS as TROTOAR_AKHIR_FPS,
  VIDEO_WIDTH as TROTOAR_AKHIR_WIDTH,
  VIDEO_HEIGHT as TROTOAR_AKHIR_HEIGHT,
} from "./ProyekTrotoarAkhirTahunExplainer";
import {
  RapatAnggaranKajianExplainer,
  DURATION_IN_FRAMES as RAPAT_ANGGARAN_DURATION,
  VIDEO_FPS as RAPAT_ANGGARAN_FPS,
  VIDEO_WIDTH as RAPAT_ANGGARAN_WIDTH,
  VIDEO_HEIGHT as RAPAT_ANGGARAN_HEIGHT,
} from "./RapatAnggaranKajianExplainer";
import {
  SarjanaMartabakExplainer,
  DURATION_IN_FRAMES as MARTABAK_DURATION,
  VIDEO_FPS as MARTABAK_FPS,
  VIDEO_WIDTH as MARTABAK_WIDTH,
  VIDEO_HEIGHT as MARTABAK_HEIGHT,
} from "./SarjanaMartabakExplainer";
import {
  SatuKomentarNegatifExplainer,
  DURATION_IN_FRAMES as KOMENTAR_NEGATIF_DURATION,
  VIDEO_FPS as KOMENTAR_NEGATIF_FPS,
  VIDEO_WIDTH as KOMENTAR_NEGATIF_WIDTH,
  VIDEO_HEIGHT as KOMENTAR_NEGATIF_HEIGHT,
} from "./SatuKomentarNegatifExplainer";
import {
  SeniBerdamaiExplainer,
  DURATION_IN_FRAMES as SENI_BERDAMAI_DURATION,
  VIDEO_FPS as SENI_BERDAMAI_FPS,
  VIDEO_WIDTH as SENI_BERDAMAI_WIDTH,
  VIDEO_HEIGHT as SENI_BERDAMAI_HEIGHT,
} from "./SeniBerdamaiExplainer";
import {
  SeniBerkataCukupExplainer,
  DURATION_IN_FRAMES as SENI_CUKUP_DURATION,
  VIDEO_FPS as SENI_CUKUP_FPS,
  VIDEO_WIDTH as SENI_CUKUP_WIDTH,
  VIDEO_HEIGHT as SENI_CUKUP_HEIGHT,
} from "./SeniBerkataCukupExplainer";
import {
  SeniMenerimaPerjuanganExplainer,
  DURATION_IN_FRAMES as SENI_PERJUANGAN_DURATION,
  VIDEO_FPS as SENI_PERJUANGAN_FPS,
  VIDEO_WIDTH as SENI_PERJUANGAN_WIDTH,
  VIDEO_HEIGHT as SENI_PERJUANGAN_HEIGHT,
} from "./SeniMenerimaPerjuanganExplainer";
import {
  SimulasiDuaNegeriExplainer,
  DURATION_IN_FRAMES as SIMULASI_DURATION,
  VIDEO_FPS as SIMULASI_FPS,
  VIDEO_WIDTH as SIMULASI_WIDTH,
  VIDEO_HEIGHT as SIMULASI_HEIGHT,
} from "./SimulasiDuaNegeriExplainer";
import { SimultaneousContrastExplainer, DURATION_IN_FRAMES as CONTRAST_DURATION } from "./SimultaneousContrastExplainer";
import {
  SistemPendidikanNilaiExplainer,
  DURATION_IN_FRAMES as PENDIDIKAN_NILAI_DURATION,
  VIDEO_FPS as PENDIDIKAN_NILAI_FPS,
  VIDEO_WIDTH as PENDIDIKAN_NILAI_WIDTH,
  VIDEO_HEIGHT as PENDIDIKAN_NILAI_HEIGHT,
} from "./SistemPendidikanNilaiExplainer";
import { SizeWeightIllusionExplainer, DURATION_IN_FRAMES as SIZE_WEIGHT_DURATION } from "./SizeWeightIllusionExplainer";
import {
  SpandukJanjiPintuKantorExplainer,
  DURATION_IN_FRAMES as SPANDUK_PINTU_DURATION,
  VIDEO_FPS as SPANDUK_PINTU_FPS,
  VIDEO_WIDTH as SPANDUK_PINTU_WIDTH,
  VIDEO_HEIGHT as SPANDUK_PINTU_HEIGHT,
} from "./SpandukJanjiPintuKantorExplainer";
import {
  SpandukSampahExplainer,
  DURATION_IN_FRAMES as SPANDUK_SAMPAH_DURATION,
  VIDEO_FPS as SPANDUK_SAMPAH_FPS,
  VIDEO_WIDTH as SPANDUK_SAMPAH_WIDTH,
  VIDEO_HEIGHT as SPANDUK_SAMPAH_HEIGHT,
} from "./SpandukSampahExplainer";
import { StroopEffectExplainer, DURATION_IN_FRAMES as STROOP_DURATION } from "./StroopEffectExplainer";
import {
  SuamiDiamPulangKerjaExplainer,
  DURATION_IN_FRAMES as SUAMI_DIAM_DURATION,
  VIDEO_FPS as SUAMI_DIAM_FPS,
  VIDEO_WIDTH as SUAMI_DIAM_WIDTH,
  VIDEO_HEIGHT as SUAMI_DIAM_HEIGHT,
} from "./SuamiDiamPulangKerjaExplainer";
import { SuamiJarangMengeluhExplainer, DURATION_IN_FRAMES as SUAMI_MENGELUH_DURATION } from "./SuamiJarangMengeluhExplainer";
import {
  SuaraHujanTenangExplainer,
  DURATION_IN_FRAMES as SUARA_HUJAN_DURATION,
  VIDEO_FPS as SUARA_HUJAN_FPS,
  VIDEO_WIDTH as SUARA_HUJAN_WIDTH,
  VIDEO_HEIGHT as SUARA_HUJAN_HEIGHT,
} from "./SuaraHujanTenangExplainer";
import {
  TakutBiasaSajaExplainer,
  DURATION_IN_FRAMES as TAKUT_BIASA_DURATION,
  VIDEO_FPS as TAKUT_BIASA_FPS,
  VIDEO_WIDTH as TAKUT_BIASA_WIDTH,
  VIDEO_HEIGHT as TAKUT_BIASA_HEIGHT,
} from "./TakutBiasaSajaExplainer";
import {
  TehPosSubuhExplainer,
  DURATION_IN_FRAMES as TEH_POS_DURATION,
  VIDEO_FPS as TEH_POS_FPS,
  VIDEO_WIDTH as TEH_POS_WIDTH,
  VIDEO_HEIGHT as TEH_POS_HEIGHT,
} from "./TehPosSubuhExplainer";
import {
  TempatPulangDiriExplainer,
  DURATION_IN_FRAMES as TEMPAT_PULANG_DURATION,
  VIDEO_FPS as TEMPAT_PULANG_FPS,
  VIDEO_WIDTH as TEMPAT_PULANG_WIDTH,
  VIDEO_HEIGHT as TEMPAT_PULANG_HEIGHT,
} from "./TempatPulangDiriExplainer";
import {
  TimbanganPasarExplainer,
  DURATION_IN_FRAMES as TIMBANGAN_PASAR_DURATION,
  VIDEO_FPS as TIMBANGAN_PASAR_FPS,
  VIDEO_WIDTH as TIMBANGAN_PASAR_WIDTH,
  VIDEO_HEIGHT as TIMBANGAN_PASAR_HEIGHT,
} from "./TimbanganPasarExplainer";
import { TroxlerFadingExplainer, DURATION_IN_FRAMES as TROXLER_DURATION } from "./TroxlerFadingExplainer";
import {
  UjungLidahLethologicaExplainer,
  DURATION_IN_FRAMES as UJUNG_LIDAH_DURATION,
  VIDEO_FPS as UJUNG_LIDAH_FPS,
  VIDEO_WIDTH as UJUNG_LIDAH_WIDTH,
  VIDEO_HEIGHT as UJUNG_LIDAH_HEIGHT,
} from "./UjungLidahLethologicaExplainer";
import {
  WaktuDewasaExplainer,
  DURATION_IN_FRAMES as WAKTU_DEWASA_DURATION,
  VIDEO_FPS as WAKTU_DEWASA_FPS,
  VIDEO_WIDTH as WAKTU_DEWASA_WIDTH,
  VIDEO_HEIGHT as WAKTU_DEWASA_HEIGHT,
} from "./WaktuDewasaExplainer";
import {
  WaktuMacetExplainer,
  DURATION_IN_FRAMES as WAKTU_MACET_DURATION,
  VIDEO_FPS as WAKTU_MACET_FPS,
  VIDEO_WIDTH as WAKTU_MACET_WIDTH,
  VIDEO_HEIGHT as WAKTU_MACET_HEIGHT,
} from "./WaktuMacetExplainer";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MerindingMusikExplainer"
        component={MerindingMusikExplainer}
        durationInFrames={MERINDING_DURATION}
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
        id="JarangUpdateSosmedExplainer"
        component={JarangUpdateSosmedExplainer}
        durationInFrames={JARANG_UPDATE_DURATION}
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
        id="SimultaneousContrastExplainer"
        component={SimultaneousContrastExplainer}
        durationInFrames={CONTRAST_DURATION}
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
        id="FidgetingFokusExplainer"
        component={FidgetingFokusExplainer}
        durationInFrames={FIDGETING_DURATION}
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
        id="MemoriEmosionalIstriExplainer"
        component={MemoriEmosionalIstriExplainer}
        durationInFrames={MEMORI_ISTRI_DURATION}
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
        id="McGurkEffectExplainer"
        component={McGurkEffectExplainer}
        durationInFrames={MCGURK_DURATION}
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
        id="PhantomVibrationExplainer"
        component={PhantomVibrationExplainer}
        durationInFrames={PHANTOM_DURATION}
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
        id="SuamiDiamPulangKerjaExplainer"
        component={SuamiDiamPulangKerjaExplainer}
        durationInFrames={SUAMI_DIAM_DURATION}
        fps={SUAMI_DIAM_FPS}
        width={SUAMI_DIAM_WIDTH}
        height={SUAMI_DIAM_HEIGHT}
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
        id="SatuKomentarNegatifExplainer"
        component={SatuKomentarNegatifExplainer}
        durationInFrames={KOMENTAR_NEGATIF_DURATION}
        fps={KOMENTAR_NEGATIF_FPS}
        width={KOMENTAR_NEGATIF_WIDTH}
        height={KOMENTAR_NEGATIF_HEIGHT}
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
        id="AkhirPekanCepatExplainer"
        component={AkhirPekanCepatExplainer}
        durationInFrames={AKHIR_PEKAN_DURATION}
        fps={AKHIR_PEKAN_FPS}
        width={AKHIR_PEKAN_WIDTH}
        height={AKHIR_PEKAN_HEIGHT}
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
        id="KopiParkirMentalAccountingExplainer"
        component={KopiParkirMentalAccountingExplainer}
        durationInFrames={KOPI_PARKIR_DURATION}
        fps={KOPI_PARKIR_FPS}
        width={KOPI_PARKIR_WIDTH}
        height={KOPI_PARKIR_HEIGHT}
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
        id="BeritaBurukBiasExplainer"
        component={BeritaBurukBiasExplainer}
        durationInFrames={BERITA_BURUK_DURATION}
        fps={BERITA_BURUK_FPS}
        width={BERITA_BURUK_WIDTH}
        height={BERITA_BURUK_HEIGHT}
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
        id="DiskonOngkirBiasExplainer"
        component={DiskonOngkirBiasExplainer}
        durationInFrames={DISKON_BIAS_DURATION}
        fps={DISKON_BIAS_FPS}
        width={DISKON_BIAS_WIDTH}
        height={DISKON_BIAS_HEIGHT}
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
        id="WaktuMacetExplainer"
        component={WaktuMacetExplainer}
        durationInFrames={WAKTU_MACET_DURATION}
        fps={WAKTU_MACET_FPS}
        width={WAKTU_MACET_WIDTH}
        height={WAKTU_MACET_HEIGHT}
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
        id="KursiTerasMasjidExplainer"
        component={KursiTerasMasjidExplainer}
        durationInFrames={MASJID_MAGHRIB_DURATION}
        fps={MASJID_MAGHRIB_FPS}
        width={MASJID_MAGHRIB_WIDTH}
        height={MASJID_MAGHRIB_HEIGHT}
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
        id="HargaDiriPekerjaanExplainer"
        component={HargaDiriPekerjaanExplainer}
        durationInFrames={HARGA_DIRI_DURATION}
        fps={HARGA_DIRI_FPS}
        width={HARGA_DIRI_WIDTH}
        height={HARGA_DIRI_HEIGHT}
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
        id="BantuanSimbolisExplainer"
        component={BantuanSimbolisExplainer}
        durationInFrames={BANTUAN_SIMBOLIS_DURATION}
        fps={BANTUAN_SIMBOLIS_FPS}
        width={BANTUAN_SIMBOLIS_WIDTH}
        height={BANTUAN_SIMBOLIS_HEIGHT}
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
        id="TehPosSubuhExplainer"
        component={TehPosSubuhExplainer}
        durationInFrames={TEH_POS_DURATION}
        fps={TEH_POS_FPS}
        width={TEH_POS_WIDTH}
        height={TEH_POS_HEIGHT}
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
        id="TakutBiasaSajaExplainer"
        component={TakutBiasaSajaExplainer}
        durationInFrames={TAKUT_BIASA_DURATION}
        fps={TAKUT_BIASA_FPS}
        width={TAKUT_BIASA_WIDTH}
        height={TAKUT_BIASA_HEIGHT}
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
        id="SpandukSampahExplainer"
        component={SpandukSampahExplainer}
        durationInFrames={SPANDUK_SAMPAH_DURATION}
        fps={SPANDUK_SAMPAH_FPS}
        width={SPANDUK_SAMPAH_WIDTH}
        height={SPANDUK_SAMPAH_HEIGHT}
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
        id="LupaKemenanganKecilExplainer"
        component={LupaKemenanganKecilExplainer}
        durationInFrames={KEMENANGAN_KECIL_DURATION}
        fps={KEMENANGAN_KECIL_FPS}
        width={KEMENANGAN_KECIL_WIDTH}
        height={KEMENANGAN_KECIL_HEIGHT}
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
        id="JalanDisulapPejabatExplainer"
        component={JalanDisulapPejabatExplainer}
        durationInFrames={JALAN_DISULAP_DURATION}
        fps={JALAN_DISULAP_FPS}
        width={JALAN_DISULAP_WIDTH}
        height={JALAN_DISULAP_HEIGHT}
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
        id="BelSepedaJajananExplainer"
        component={BelSepedaJajananExplainer}
        durationInFrames={BEL_SEPEDA_DURATION}
        fps={BEL_SEPEDA_FPS}
        width={BEL_SEPEDA_WIDTH}
        height={BEL_SEPEDA_HEIGHT}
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
        id="MenghakimiDiriSendiriExplainer"
        component={MenghakimiDiriSendiriExplainer}
        durationInFrames={MENGHAKIMI_DIRI_DURATION}
        fps={MENGHAKIMI_DIRI_FPS}
        width={MENGHAKIMI_DIRI_WIDTH}
        height={MENGHAKIMI_DIRI_HEIGHT}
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
        id="FasilitasCantikBrosurExplainer"
        component={FasilitasCantikBrosurExplainer}
        durationInFrames={FASILITAS_BROSUR_DURATION}
        fps={FASILITAS_BROSUR_FPS}
        width={FASILITAS_BROSUR_WIDTH}
        height={FASILITAS_BROSUR_HEIGHT}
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
        id="SpandukJanjiPintuKantorExplainer"
        component={SpandukJanjiPintuKantorExplainer}
        durationInFrames={SPANDUK_PINTU_DURATION}
        fps={SPANDUK_PINTU_FPS}
        width={SPANDUK_PINTU_WIDTH}
        height={SPANDUK_PINTU_HEIGHT}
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
        id="HarusTerlihatBaikExplainer"
        component={HarusTerlihatBaikExplainer}
        durationInFrames={HARUS_BAIK_DURATION}
        fps={HARUS_BAIK_FPS}
        width={HARUS_BAIK_WIDTH}
        height={HARUS_BAIK_HEIGHT}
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
        id="KursiKosongTransportasiExplainer"
        component={KursiKosongTransportasiExplainer}
        durationInFrames={KURSI_KOSONG_DURATION}
        fps={KURSI_KOSONG_FPS}
        width={KURSI_KOSONG_WIDTH}
        height={KURSI_KOSONG_HEIGHT}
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
        id="SeniBerkataCukupExplainer"
        component={SeniBerkataCukupExplainer}
        durationInFrames={SENI_CUKUP_DURATION}
        fps={SENI_CUKUP_FPS}
        width={SENI_CUKUP_WIDTH}
        height={SENI_CUKUP_HEIGHT}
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
        id="GajiNaikTenangHilangExplainer"
        component={GajiNaikTenangHilangExplainer}
        durationInFrames={GAJI_NAIK_DURATION}
        fps={GAJI_NAIK_FPS}
        width={GAJI_NAIK_WIDTH}
        height={GAJI_NAIK_HEIGHT}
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
        id="SeniBerdamaiExplainer"
        component={SeniBerdamaiExplainer}
        durationInFrames={SENI_BERDAMAI_DURATION}
        fps={SENI_BERDAMAI_FPS}
        width={SENI_BERDAMAI_WIDTH}
        height={SENI_BERDAMAI_HEIGHT}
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
        id="OrangTuaSakitExplainer"
        component={OrangTuaSakitExplainer}
        durationInFrames={ORANG_TUA_SAKIT_DURATION}
        fps={ORANG_TUA_SAKIT_FPS}
        width={ORANG_TUA_SAKIT_WIDTH}
        height={ORANG_TUA_SAKIT_HEIGHT}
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
        id="KalahCepatExplainer"
        component={KalahCepatExplainer}
        durationInFrames={KALAH_CEPAT_DURATION}
        fps={KALAH_CEPAT_FPS}
        width={KALAH_CEPAT_WIDTH}
        height={KALAH_CEPAT_HEIGHT}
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
        id="PosRondaExplainer"
        component={PosRondaExplainer}
        durationInFrames={POS_RONDA_DURATION}
        fps={POS_RONDA_FPS}
        width={POS_RONDA_WIDTH}
        height={POS_RONDA_HEIGHT}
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
        id="LampuMerahExplainer"
        component={LampuMerahExplainer}
        durationInFrames={LAMPU_MERAH_DURATION}
        fps={LAMPU_MERAH_FPS}
        width={LAMPU_MERAH_WIDTH}
        height={LAMPU_MERAH_HEIGHT}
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
        id="SarjanaMartabakExplainer"
        component={SarjanaMartabakExplainer}
        durationInFrames={MARTABAK_DURATION}
        fps={MARTABAK_FPS}
        width={MARTABAK_WIDTH}
        height={MARTABAK_HEIGHT}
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
    </>
  );
};
