/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExternalLink, Instagram, Info } from 'lucide-react';
import { Step } from '../types';
import { PromptBox } from '../components/PromptBox';

export const getStepsData = (copiedId: string | null, onCopy: (text: string, id: string) => void): Step[] => [
  // ADIM 1: KAYIT
  {
    id: 1,
    title: "🚀 Longevity Guide GPT'ye Kayıt",
    content: (
      <div className="space-y-4">
        <div className="card">
          <h3 className="text-xl font-bold mb-4 text-teal-medium">Kayıt Adımları</h3>
          <ol className="list-decimal list-inside space-y-3 text-slate-700">
            <li>ChatGPT hesabınız yoksa oluşturun.</li>
            <li>Gmail ile giriş yapmanız önerilir.</li>
            <li>Aşağıdaki butona tıklayarak GPT'ye erişin.</li>
            <li>"Start Chat" veya "Sohbeti Başlat" diyerek ilk adımınızı atın.</li>
          </ol>
          <div className="mt-8">
            <a 
              href="https://chatgpt.com/g/g-GKsuaDZUU-longevity-guide" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              Longevity Guide'a Git <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </div>
    )
  },
  // ADIM 2: GÜNLÜK BESLENME TABLOSU
  {
    id: 2,
    title: "📝 Günlük Beslenme Tablosu Oluşturma",
    content: (
      <div className="space-y-4">
        <div className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-bold text-teal-medium">Hedef GPT: Longevity Guide</h3>
              <p className="text-sm text-slate-500">Günlük aktivite ve beslenme planınızı tabloya dökün.</p>
            </div>
            <a href="https://chatgpt.com/g/g-GKsuaDZUU-longevity-guide" target="_blank" className="text-green-600 hover:underline flex items-center gap-1 text-sm">
              GPT'ye Git <ExternalLink size={14} />
            </a>
          </div>
          
          <PromptBox 
            id="step2"
            copiedId={copiedId}
            onCopy={onCopy}
            text={`📅 Günlük Aktivite & Beslenme Tablosu – 11.04.2026 (Cumartesi)

🎯 Amaç: Yağ yakımı • IF uyumu • Düşük insülin • Kas korunumu • Ödem azaltma • Enerji yönetimi

🕐 Saat, 📝 Öğün / Aktivite, İçerik (kalem kalem), 💬 Notlar & Hedefler, 🔥 Kalori (yaklaşık), 💪 Protein

Burada tablo olarak yazar mısın?

📋 Aktivite İçerik Detayı sütununda 🥚 1 yumurta -> 🥚 1 yumurta (70 kalori) gibi düzenler misin?`}
          />
        </div>
      </div>
    )
  },
  // ADIM 3: KENDİ BİLGİLERİNİ GİR
  {
    id: 3,
    title: "📋 Kendi Bilgilerinizi Girin",
    content: (
      <div className="space-y-4">
        <div className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-bold text-teal-medium">Hedef GPT: Longevity Guide</h3>
              <p className="text-sm text-slate-500 italic">Boşlukları kendi bilgilerinizle doldurun</p>
            </div>
          </div>
          
          <PromptBox 
            id="step3"
            copiedId={copiedId}
            onCopy={onCopy}
            text={`Bugünkü bilgilerim:

Dün akşam saat _____ de yattım
Bu sabah saat _____ de kalktım

Yediklerim:
___:___ - (ne yediyseniz yazın)
___:___ - (ne yediyseniz yazın)
___:___ - (ne yediyseniz yazın)
___:___ - (ne yediyseniz yazın)
___:___ - (ne yediyseniz yazın)`}
          />
        </div>
      </div>
    )
  },
  // ADIM 4: GÜN KAPANIŞI ANALİZİ
  {
    id: 4,
    title: "🌙 Gün Kapanışı Analizi (6 Metrik)",
    content: (
      <div className="space-y-4">
        <div className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-bold text-teal-medium">Hedef GPT: Longevity Guide</h3>
              <p className="text-sm text-slate-500">Gününüzü 6 farklı metrik üzerinden değerlendirin.</p>
            </div>
          </div>
          
          <PromptBox 
            id="step4"
            copiedId={copiedId}
            onCopy={onCopy}
            text={`Bugünkü tüm yediklerimi ve aktivitelerimi analiz et.

Şu başlıklarda değerlendirme yap:

⏳ IF (Intermittent Fasting) Analizi
- Yeme pencereme uydum mu?
- Oruç saatlerinde kural dışı bir şey yedim/içtim mi?
- IF skorum kaç?

🍭 Glisemik Yük Değerlendirmesi
- Bugün kan şekerimi ne kadar yükselttim?
- Yüksek glisemik indeksli ne tükettim?
- İnsülin direnci açısından durum nedir?

🧬 Longevity Uyumluluk Puanı
- Bugün hücre yenilenmesine katkı sağladım mı?
- Anti-aging besinler tükettim mi?
- Oksidatif stres yaratan ne yedim?

🎯 Genel Longevity Skoru (100 üzerinden)
- Tüm faktörleri değerlendirerek puan ver
- Güçlü yönlerim neler?
- Zayıf yönlerim neler?

📉 Kilo Yorumu (çok önemli)
- Bugünkü beslenme kilo hedefime uygun mu?
- Kalori açığı/fazlası var mı?
- Yarın ne yapmalıyım?

🧠 Günün Özeti (net ve dürüst)
- Bugün genel olarak nasıl geçti?
- En büyük başarım ne?
- En büyük hatam ne?
- Yarın için 1 öncelikli hedef`}
          />
        </div>
      </div>
    )
  },
  // ADIM 5: IF YİYECEK SORGULARI
  {
    id: 5,
    title: "🍫 IF Analizi ve Yiyecek Sorguları",
    content: (
      <div className="space-y-6">
        <div className="bg-green-100 border-l-4 border-green-500 p-4 rounded-r-lg">
          <div className="flex gap-3">
            <Info className="text-green-600 shrink-0" />
            <div className="text-sm text-green-800">
              <p className="font-bold mb-1">ÖNEMLİ BİLGİ:</p>
              <p>🟢 <strong>YEME PENCERESİ İÇİNDE</strong> (örn: 09:00-17:00) → Kola, çerez, boza bile tüketseniz IF BOZULMAZ!</p>
              <p className="mt-1">🔴 <strong>YEME PENCERESİ DIŞINDA</strong> → Sadece su, sade çay, sade kahve.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { id: '5-1', label: 'Günlük Plan', text: 'Bugün (___/___/2026) IF ve longevity için ne yapayım?' },
            { id: '5-2', label: 'Çerez', text: 'Çerez yemek istiyorum.\nIF için analiz eder misin?' },
            { id: '5-3', label: 'Kola', text: 'Kola içmek istiyorum.\nIF için analiz eder misin?' },
            { id: '5-4', label: 'Boza', text: 'Boza içmek istiyorum.\nIF için analiz eder misin?' }
          ].map((p) => (
            <div key={p.id} className="card !p-4 !mb-0">
              <h4 className="font-bold text-teal-medium mb-2">{p.label}</h4>
              <PromptBox id={p.id} text={p.text} isSmall copiedId={copiedId} onCopy={onCopy} />
            </div>
          ))}
        </div>
      </div>
    )
  },
  // ADIM 6: LONGEVITY 11 İLKE
  {
    id: 6,
    title: "🌿 Longevity'nin 11 Temel İlkesi",
    content: (
      <div className="space-y-4">
        <div className="card">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: "🏃♂️", text: "Hareketli yaşam" },
              { icon: "💪", text: "Kas kütlesi" },
              { icon: "🛌", text: "Uyku kalitesi" },
              { icon: "❤️", text: "Kardiyorespiratuvar sağlık" },
              { icon: "🧠", text: "Duygusal sağlamlık" },
              { icon: "🤗", text: "Güçlü sosyal bağlar" },
              { icon: "💃🏻", text: "Stres yönetimi + iyimserlik" },
              { icon: "🥗", text: "Kişiye özgü beslenme + mikrobiyom" },
              { icon: "🌿", text: "Toksik yüklerin azaltılması" },
              { icon: "🌳", text: "Sirkadiyen ritim" },
              { icon: "💊", text: "Vitamin-mineral dengesi" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-2xl">{item.icon}</span>
                <span className="text-sm font-medium text-slate-700">{item.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <a 
              href="https://www.instagram.com/longevity.story/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary w-full bg-linear-to-r from-purple-600 to-pink-600"
            >
              Instagram'da Takip Et <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>
    )
  },
  // ADIM 7: KİLO TAKİP GRAFİĞİ
  {
    id: 7,
    title: "📊 Kilo Takip Grafiği (MS Project Pro)",
    content: (
      <div className="space-y-4">
        <div className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-bold text-teal-medium">Hedef GPT: MS Project Pro</h3>
              <p className="text-sm text-slate-500">Gelişmiş grafikler için MS Project Pro kullanın.</p>
            </div>
            <a href="https://chatgpt.com/g/g-SZqNg3QPk-msproject-pro" target="_blank" className="text-green-600 hover:underline flex items-center gap-1 text-sm">
              GPT'ye Git <ExternalLink size={14} />
            </a>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-slate-700 mb-2">1. Şablon Prompt</h4>
              <PromptBox id="7-1" copiedId={copiedId} onCopy={onCopy} text={`Benim için burada bir kilo takip grafiği oluştur.

📊 GRAFİK ÖZELLİKLERİ:
- Çizgi grafik (Line Chart) olsun

📈 VERİ YAPISI:
- Başlangıç kilosu: {XX,X} kg
- Hedef: Haftalık 0.5 kg kayıp
- Süre: 24 hafta (168 gün)
- Başlangıç tarihi: XX Nisan 2026

📉 İKİ ÇİZGİ OLACAK:
1. Planlanan Kilo (Mavi çizgi): XX kg'dan başlayıp her hafta 0.5 kg düşen düz çizgi
2. Gerçekleşen Kilo (Kırmızı çizgi): Günlük tartı değerleri, noktalarla
   - XX Nisan 2026: XX.X kg
   - Her noktanın yanında değeri yazsın (örn: XX.X kg)

📅 EK ÖZELLİKLER:
- Her 2 haftada (14 günde) bir dikey kesikli kırmızı çizgi (diyetisyen randevusu)
- Y ekseni: XX-XX kg arası
- X ekseni: Tarihler
- Başlık: "24 Haftalık Kilo Takibi - Güncel Gerçekleşen Tartılar"
- Türkçe etiketler

Bugün XX.XX.2026 itibariyle kilo takibine başladık.`} />
            </div>

            <div>
              <h4 className="font-bold text-slate-700 mb-2">2. Örnek (Dolu Hali)</h4>
              <PromptBox id="7-2" copiedId={copiedId} onCopy={onCopy} text={`Benim için burada bir kilo takip grafiği oluştur.

📊 GRAFİK ÖZELLİKLERİ:
- Çizgi grafik (Line Chart) olsun

📈 VERİ YAPISI:
- Başlangıç kilosu: 99,9 kg
- Hedef: Haftalık 0.5 kg kayıp
- Süre: 24 hafta (168 gün)
- Başlangıç tarihi: 11 Nisan 2026

📉 İKİ ÇİZGİ OLACAK:
1. Planlanan Kilo (Mavi çizgi): 100 kg'dan başlayıp her hafta 0.5 kg düşen düz çizgi
2. Gerçekleşen Kilo (Kırmızı çizgi): Günlük tartı değerleri, noktalarla
   - 11 Nisan 2026: 99.9 kg
   - Her noktanın yanında değeri yazsın (örn: 99.9 kg)

📅 EK ÖZELLİKLER:
- Her 2 haftada (14 günde) bir dikey kesikli kırmızı çizgi (diyetisyen randevusu)
- Y ekseni: 85-100 kg arası
- X ekseni: Tarihler
- Başlık: "24 Haftalık Kilo Takibi - Güncel Gerçekleşen Tartılar"
- Türkçe etiketler

Bugün 11.04.2026 itibariyle kilo takibine başladık.`} />
            </div>
          </div>
        </div>
      </div>
    )
  },
  // ADIM 8: AY GEÇİŞİ
  {
    id: 8,
    title: "🔄 Ay Geçişi - Veri Taşıma",
    content: (
      <div className="space-y-4">
        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-r-lg mb-6">
          <div className="flex gap-3">
            <Info className="text-yellow-600 shrink-0" />
            <div className="text-sm text-yellow-800">
              <p className="font-bold">DİKKAT:</p>
              <p>ChatGPT'nin belleği sınırlıdır. Her ay yeni bir sohbet açıp eski verileri taşımalısınız.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { id: '8-1', label: '1. Kilo Verileri', text: 'GG.AA.YYYY – GG.AA.YYYY Tarih Günlük Değişim bilgilerini yazar mısın?', example: 'Örnek: "01.04.2026 – 30.04.2026 Tarih Günlük Değişim bilgilerini yazar mısın?"' },
            { id: '8-2', label: '2. Tüm Oturum', text: 'Tüm oturumu analiz eder misin?' },
            { id: '8-3', label: '3. Protein Tablosu', text: 'GG.AA.YYYY – GG.AA.YYYY Tarih Bazlı Öğün & Protein Tablosu burada tablo olarak yazar mısın?' },
            { id: '8-4', label: '4. Uyku Tablosu', text: 'GG.AA.YYYY – GG.AA.YYYY Tüm tarihleri, Tarih, öğün saatleri, uyku uyuma saatleri tablo olarak burada yazar mısın?' },
            { id: '8-5', label: '5. Yeni Sohbette', text: 'Analiz eder misin?' }
          ].map((p) => (
            <div key={p.id} className="card !p-4">
              <h4 className="font-bold text-teal-medium mb-2">{p.label}</h4>
              <PromptBox id={p.id} text={p.text} copiedId={copiedId} onCopy={onCopy} />
              {p.example && <p className="mt-2 text-xs text-slate-500 italic">{p.example}</p>}
            </div>
          ))}
        </div>
      </div>
    )
  }
];
