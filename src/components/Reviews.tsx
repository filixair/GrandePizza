import { Star, MessageSquareQuote, Heart } from 'lucide-react';

interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
  tag: string;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    author: "Marta i Tomasz Wiśniewscy",
    rating: 5,
    text: "Prawdziwie domowa pizzeria! Nie oszczędzają na składnikach – pizza boczkiem i cebulką pachnie tak, jak u babci na wsi. Ciasto jest chrupiące na brzegu, ale puszyste i miękkie w środku. Nasze ulubione miejsce na niedzielny obiad z dziećmi.",
    date: "Tydzień temu",
    tag: "Rodzinny obiad"
  },
  {
    id: 2,
    author: "Kamil Grabowski",
    rating: 5,
    text: "Najlepsza pizza w Krakowie, jeśli szukasz autentyczności i hojności. Sos pomidorowy ma ten głęboki, ziołowy aromat, a mozzarella ciągnie się idealnie. Zamawianie przez telefon to czysta przyjemność, pan przyjmujący zamówienie jest niesamowicie uprzejmy i doradził mi idealne dodatki!",
    date: "3 dni temu",
    tag: "Stały gość"
  },
  {
    id: 3,
    author: "Karolina Mazur",
    rating: 5,
    text: "Kameralny i niezwykle przytulny klimat. Pizza z rukolą i dojrzewającą szynką to mistrzostwo, ale to, co naprawdę skrada serce, to domowa atmosfera. Czuć, że to rodzinny biznes prowadzony z pasją. Zawsze wracam z uśmiechem!",
    date: "2 tygodnie temu",
    tag: "Klimatyczne miejsce"
  },
  {
    id: 4,
    author: "Janusz z Podgórza",
    rating: 5,
    text: "Wspaniałe domowe smaki. Składników jest mnóstwo, ciasto idealnie wypieczone w tradycyjnym piecu. Kiedy dzwonię zamówić na piątkowy wieczór, pizza jest gotowa do odbioru dokładnie o ustalonej minucie. Gorąco polecam wszystkim krakusom!",
    date: "Wczoraj",
    tag: "Odbiór osobisty"
  }
];

export default function Reviews() {
  return (
    <section className="bg-[#fcfaf7] py-20 border-t border-stone-200/60" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border border-amber-200">
            <Star className="h-3 w-3 fill-amber-600 text-amber-600" />
            <span>Opinie naszych gości</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
            Co mówią o nas miłośnicy <br className="hidden sm:block"/>
            domowego smaku?
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base font-light leading-relaxed max-w-xl mx-auto">
            Nasza duma to zadowoleni goście, którzy wracają po zapach świeżo pieczonego ciasta i serdeczną atmosferę. Przeczytaj szczere opinie o Grande Pizza!
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((review) => (
            <div 
              key={review.id} 
              className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/80 shadow-md shadow-stone-100/50 hover:shadow-lg hover:border-amber-300/40 transition-all duration-300 relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-stone-100 group-hover:text-amber-100 transition-colors">
                <MessageSquareQuote className="h-12 w-12 stroke-[1.5]" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />
                ))}
              </div>

              {/* Text */}
              <p className="text-stone-700 text-sm sm:text-base font-sans font-light leading-relaxed mb-6 italic relative z-10">
                "{review.text}"
              </p>

              {/* Author & Info */}
              <div className="flex items-center justify-between border-t border-stone-100 pt-4 mt-auto">
                <div>
                  <h4 className="font-serif text-sm sm:text-base font-bold text-stone-900 flex items-center gap-1.5">
                    {review.author}
                    <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500 shrink-0" />
                  </h4>
                  <span className="text-[11px] text-stone-400 font-mono block mt-0.5">{review.date}</span>
                </div>
                <span className="px-2.5 py-1 bg-stone-50 text-stone-600 rounded-lg text-[11px] font-mono border border-stone-100">
                  {review.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Call-to-action */}
        <div className="mt-16 text-center bg-amber-50 border border-amber-200/60 p-6 sm:p-8 rounded-2xl max-w-2xl mx-auto">
          <p className="text-stone-700 text-sm font-sans font-medium">
            Dołącz do grona zadowolonych gości! Zadzwoń, zamów swoją ulubioną kompozycję i przekonaj się sam, jak smakuje pasja.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <a 
              href="tel:+48123456789" 
              className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-sans text-sm font-bold px-6 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
            >
              📞 +48 123 456 789
            </a>
            <span className="text-xs text-stone-500 font-mono">Dostawa & Odbiór osobisty (Kraków)</span>
          </div>
        </div>

      </div>
    </section>
  );
}
