import { GraduationCap } from "@phosphor-icons/react/GraduationCap";
import { Student } from "@phosphor-icons/react/Student";
import { LightbulbFilament } from "@phosphor-icons/react/LightbulbFilament";
import { Shapes } from "@phosphor-icons/react/Shapes";
import { Circuitry } from "@phosphor-icons/react/Circuitry";
import { Cpu } from "@phosphor-icons/react/Cpu";
import { ChalkboardTeacher } from "@phosphor-icons/react/ChalkboardTeacher";
import { UsersThree } from "@phosphor-icons/react/UsersThree";
import { Atom } from "@phosphor-icons/react/Atom";
import { Flask } from "@phosphor-icons/react/Flask";
import { BookOpenText } from "@phosphor-icons/react/BookOpenText";
import { Books } from "@phosphor-icons/react/Books";
import { Laptop } from "@phosphor-icons/react/Laptop";
import { Desktop } from "@phosphor-icons/react/Desktop";
import { PencilLine } from "@phosphor-icons/react/PencilLine";
import { Exam } from "@phosphor-icons/react/Exam";

// Each pair of cube faces points to the same classroom activity.
export const courses = [
  {
    id: "planning",
    name: "Ders tasarımı",
    icons: [GraduationCap, Student],
    title: "Dersi son sorudan başlayarak planla",
    summary: "Dersin sonunda öğrenciden beklediğin yanıtı kullanarak etkinliğini tasarla.",
    steps: [
      "Ders bitince herkesin yanıtlayabilmesini istediğin bir soru yaz. Örneğin “Bir gölge gün boyunca neden yer değiştirir?”",
      "İyi bir yanıtta duymak istediğin iki kavramı belirle. Bu örnekte ışığın yönünü ve cismin konumunu seçebilirsin.",
      "Öğrencilere bir el feneri ve kalemle deneme yaptır. Ardından ilk soruyu sor ve yanıtlarında bu iki kavramı nasıl kullandıklarına bak.",
    ],
  },
  {
    id: "ideas",
    name: "Yaratıcı düşünme",
    icons: [LightbulbFilament, Shapes],
    title: "Bir nesneye yeni bir iş bul",
    summary: "Tek bir doğru yanıtı olmayan sorularla sınıfta farklı fikirlerin ortaya çıkmasına alan aç.",
    steps: [
      "Sınıfa bir ataş göster. “Bu ataşı kâğıt tutmak dışında nasıl kullanabiliriz?” diye sor.",
      "İki dakika boyunca herkes kendi fikirlerini yazsın. Bu sırada hiçbir fikri değerlendirme.",
      "Öğrencileri ikili gruplara ayır. Her grup iki fikri birleştirip yeni bir kullanım alanı çizsin ve sınıfa anlatsın.",
    ],
  },
  {
    id: "ai",
    name: "Eğitimde yapay zekâ",
    icons: [Circuitry, Cpu],
    title: "Aynı konuyu iki düzeyde anlat",
    summary: "Bir metni farklı okuma düzeylerine uyarlarken yapay zekânın önerilerini karşılaştır ve düzenle.",
    steps: [
      "Dersinde kullanacağın, kişisel bilgi içermeyen kısa bir açıklama seç.",
      "Yapay zekâya şu yönergeyi ver. “Bu metni 3. ve 6. sınıflar için ayrı ayrı yaz. Ana fikri koru ve her metne günlük hayattan bir örnek ekle.”",
      "İki metni kaynakla karşılaştır. Eksik veya hatalı bilgileri düzelt ve iki grubun da yanıtlayabileceği ortak bir soru hazırla.",
    ],
  },
  {
    id: "classroom",
    name: "Sınıf yönetimi",
    icons: [ChalkboardTeacher, UsersThree],
    title: "Sessiz kalanlara da söz ver",
    summary: "Düşün, eşleş, paylaş tekniğiyle öğrencilerine konuşmadan önce hazırlanma fırsatı tanı.",
    steps: [
      "Konuya dair açık uçlu bir soru sor. Yanıtları hemen almadan herkese bir dakika düşünme ve not alma süresi ver.",
      "Her öğrenci fikrini yanındaki arkadaşıyla paylaşsın. Bir dakika sonra dinleyen ve konuşan yer değiştirsin.",
      "Gönüllülerden, arkadaşlarının fikrinde ilgilerini çeken bir noktayı sınıfla paylaşmalarını iste.",
    ],
  },
  {
    id: "stem",
    name: "STEM etkinlikleri",
    icons: [Atom, Flask],
    title: "Kâğıttan bir köprü kur",
    summary: "Öğrencilerin bir tasarım değişikliğinin taşıma kapasitesini nasıl etkilediğini ölçmesini sağla.",
    steps: [
      "İki kitabı aralarında bir karış boşluk olacak şekilde yerleştir. Üzerlerine düz bir kâğıt koyarak köprü oluştur.",
      "Köprü çökene kadar ortasına tek tek bozuk para eklet. Taşıdığı son para sayısını kaydettir.",
      "Aynı kâğıdı akordeon gibi katlayarak deneyi aynı açıklıkta tekrarlat. Sonuçların neden değiştiğini sınıfta tartış.",
    ],
  },
  {
    id: "reading",
    name: "Okuma stratejileri",
    icons: [BookOpenText, Books],
    title: "Tahminini metinden bir ipucuyla destekle",
    summary: "Öğrencilerinin okurken kendi tahminlerini nasıl sınayabileceklerini göster.",
    steps: [
      "Öykünün yalnızca başlığını ve ilk paragrafını paylaş. Herkes bir sonraki olay için bir tahmin yazsın.",
      "Öğrencilerden tahminlerine dayanak olan sözcüklerin altını çizmelerini iste.",
      "Öyküyü okuduktan sonra ilk tahminlere dön. “Hangi cümleyi okuduğunda fikrin değişti?” sorusuyla konuşmayı başlat.",
    ],
  },
  {
    id: "digital",
    name: "Dijital araçlar",
    icons: [Laptop, Desktop],
    title: "Ortak bir kavram haritası oluştur",
    summary: "Dijital bir panoda öğrencilerinin aynı konuya nasıl farklı bağlantılar kurduğunu görünür kıl.",
    steps: [
      "Okulunda kullandığın dijital panonun ortasına ana kavramı yaz. Örneğin “su döngüsü” ile başla.",
      "Her grup panoya bir kavram eklesin. Bir ok çizip kendi kavramı ile başka bir grubun kavramı arasındaki ilişkiyi yazsın.",
      "Haritayı sınıfla incele. Gruplardan bir bağlantıyı seçip günlük hayattan bir örnekle açıklamalarını iste.",
    ],
  },
  {
    id: "assessment",
    name: "Ölçme ve değerlendirme",
    icons: [PencilLine, Exam],
    title: "Son üç dakikada öğrenmeyi yokla",
    summary: "Çıkış biletleriyle bir sonraki derste hangi konuyu yeniden ele alacağını belirle.",
    steps: [
      "Dersin bitimine üç dakika kala herkese küçük bir kâğıt dağıt.",
      "Öğrencilerden iki cümleyi tamamlamalarını iste. “Bugün öğrendiğim bir şey…” ve “Hâlâ merak ettiğim bir şey…”",
      "Yanıtları ortak sorulara göre grupla. Bir sonraki derse en sık karşılaştığın soruya yönelik kısa bir örnekle başla.",
    ],
  },
];
