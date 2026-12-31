import { useState } from 'react';
import { Brain, CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';

const QUIZZES = {
  'Full Stack Developer': [
    {
      q: 'რომელი ბიბლიოთეკა გამოიყენება React-ში გვერდებს შორის ნავიგაციისთვის?',
      options: ['React Router', 'Mongoose', 'bcrypt', 'Nodemon'],
      answer: 0,
    },
    {
      q: 'რა როლი აქვს JWT ტოკენს ვებ აპლიკაციაში?',
      options: ['ფერების შეცვლა', 'ავტორიზაცია და მომხმარებლის დადასტურება', 'სურათების შეკუმშვა', 'CSS-ის კომპილაცია'],
      answer: 1,
    },
    {
      q: 'რომელი HTTP მეთოდი გამოიყენება მონაცემის განახლებისთვის (Update)?',
      options: ['GET', 'DELETE', 'PUT', 'HEAD'],
      answer: 2,
    },
    {
      q: 'რა არის REST API?',
      options: ['სურათების რედაქტორი', 'Front-End-სა და Back-End-ს შორის კომუნიკაციის სტანდარტი', 'მონაცემთა ბაზა', 'კოდის ფონტი'],
      answer: 1,
    },
    {
      q: 'რომელი პლატფორმა გამოიყენება React Front-End-ის ჰოსტინგისთვის?',
      options: ['Vercel', 'MongoDB Atlas', 'Postman', 'Figma'],
      answer: 0,
    },
    {
      q: 'რატომ ვიყენებთ .gitignore ფაილს?',
      options: ['კოდის გასალამაზებლად', 'node_modules და .env ფაილების GitHub-ზე არასატვირთად', 'სერვერის გასაშვებად', 'პაკეტების დასაყენებლად'],
      answer: 1,
    },
  ],
  'AI Engineer': [
    {
      q: 'რა არის Prompt Engineering?',
      options: [
        'კომპიუტერის გაწმენდა',
        'AI მოდელისთვის ზუსტი და ეფექტური ინსტრუქციების შექმნა',
        'მხოლოდ CSS სტილების წერა',
        'ბაზის სარეზერვო კოპირება',
      ],
      answer: 1,
    },
    {
      q: 'სად უნდა ინახებოდეს Gemini API გასაღები უსაფრთხოდ?',
      options: ['Front-End კოდში', 'GitHub-ზე საჯაროდ', 'Back-End-ის .env ფაილში', 'HTML სათაურში'],
      answer: 2,
    },
    {
      q: 'რომელი ენაა ყველაზე პოპულარული Machine Learning-ში?',
      options: ['Python', 'HTML', 'CSS', 'Markdown'],
      answer: 0,
    },
    {
      q: 'რას ნიშნავს LLM?',
      options: ['Large Language Model', 'Local Link Manager', 'Linux Load Module', 'Low Level Memory'],
      answer: 0,
    },
    {
      q: 'რომელი ბიბლიოთეკა გამოიყენება ნეირონული ქსელების შესაქმნელად?',
      options: ['PyTorch / TensorFlow', 'Tailwind CSS', 'React Router', 'Express'],
      answer: 0,
    },
    {
      q: 'რა არის RAG (Retrieval-Augmented Generation)?',
      options: ['სურათის ფილტრი', 'AI-ის დაკავშირება გარე მონაცემებთან/დოკუმენტებთან', 'ბრაუზერის გაფართოება', 'პაროლის ჰეშირება'],
      answer: 1,
    },
  ],
  Cybersecurity: [
    {
      q: 'რატომ გამოიყენება bcrypt პაროლებისთვის?',
      options: ['პაროლის გასალამაზებლად', 'პაროლის უსაფრთხოდ დასაჰეშირებლად', 'ინტერნეტის ასაჩქარებლად', 'ფონტების ჩასატვირთად'],
      answer: 1,
    },
    {
      q: 'რას ნიშნავს ორფაქტორიანი ავთენტიფიკაცია (2FA)?',
      options: ['ორი პაროლის დამახსოვრება', 'შესვლის დამატებითი დადასტურება (მაგ. კოდით)', 'ორი ბრაუზერის გახსნა', 'ფაილის ორჯერ შენახვა'],
      answer: 1,
    },
    {
      q: 'რა არის ფიშინგი (Phishing)?',
      options: ['კოდის ოპტიმიზაცია', 'ყალბი ბმულებით/წერილებით მონაცემების მოპარვა', 'სერვერის განახლება', 'დიზაინის ტესტირება'],
      answer: 1,
    },
    {
      q: 'რა არის SQL Injection?',
      options: ['ბაზაში მავნე კოდის შეტანის შეტევა', 'ბაზის ბექაფი', 'CSS ანიმაცია', 'Wi-Fi-ს გამაძლიერებელი'],
      answer: 0,
    },
    {
      q: 'რომელი პროტოკოლია დაცული ვებ-კავშირისთვის?',
      options: ['HTTP', 'FTP', 'HTTPS', 'Telnet'],
      answer: 2,
    },
    {
      q: 'რომელი ხელსაწყო გამოიყენება ქსელური ტრაფიკის ანალიზისთვის?',
      options: ['Wireshark', 'Figma', 'Photoshop', 'Vite'],
      answer: 0,
    },
  ],
  'UI/UX Designer': [
    {
      q: 'რას ნიშნავს Mobile-First დიზაინი?',
      options: ['ჯერ მობილური ვერსიის დაპროექტება, მერე დესკტოპის', 'მხოლოდ მობილურზე მუშაობა', 'ანიმაციების გათიშვა', 'მხოლოდ შავ-თეთრი ფერები'],
      answer: 0,
    },
    {
      q: 'რომელი ხელსაწყოა ყველაზე პოპულარული UI/UX პროტოტიპირებისთვის?',
      options: ['Figma', 'Notepad', 'MongoDB', 'Postman'],
      answer: 0,
    },
    {
      q: 'რატომ არის მნიშვნელოვანი Loading და Error მდგომარეობები?',
      options: ['უბრალოდ დეკორაციისთვის', 'მომხმარებლისთვის გასაგები უკუკავშირის მისაცემად', 'ფაილის ზომის გასაზრდელად', 'ბაზის წასაშლელად'],
      answer: 1,
    },
    {
      q: 'რა არის Wireframe?',
      options: ['გვერდის სტრუქტურის მარტივი მონახაზი', 'სერვერის პაროლი', 'ფერთა პალიტრა', 'მზა კოდი'],
      answer: 0,
    },
    {
      q: 'რას ნიშნავს UX?',
      options: ['User Experience (მომხმარებლის გამოცდილება)', 'Universal XML', 'Ultra Express', 'User Export'],
      answer: 0,
    },
    {
      q: 'რატომ არის მნიშვნელოვანი ფერების კონტრასტი?',
      options: ['ტექსტის ადვილად წასაკითხად და ხელმისაწვდომობისთვის', 'მხოლოდ ბნელი თემისთვის', 'სერვერის ასაჩქარებლად', 'არ აქვს მნიშვნელობა'],
      answer: 0,
    },
  ],
  'Prompt Engineer': [
    {
      q: 'რა არის System Prompt?',
      options: ['AI-ის მთავარი ქცევისა და როლის ინსტრუქცია', 'კომპიუტერის BIOS', 'სერვერის პორტი', 'CSS ცვლადი'],
      answer: 0,
    },
    {
      q: 'რატომ ვაძლევთ AI-ს მაგალითებს (Few-shot prompting)?',
      options: ['უკეთესი და ზუსტი ფორმატის პასუხის მისაღებად', 'პასუხის გასაუარესებლად', 'ინტერნეტის გასათიშად', 'მხოლოდ დიზაინისთვის'],
      answer: 0,
    },
    {
      q: 'რა არის Hallucination AI-ში?',
      options: ['როცა AI თავდაჯერებულად იგონებს არასწორ ფაქტს', 'სწრაფი ინტერნეტი', 'ვიდეო ანიმაცია', 'სერვერის განახლება'],
      answer: 0,
    },
    {
      q: 'რას აკონტროლებს Temperature პარამეტრი?',
      options: ['პროცესორის ტემპერატურას', 'პასუხის კრეატიულობასა და შემთხვევითობას', 'ეკრანის სიკაშკაშეს', 'ფაილის ზომას'],
      answer: 1,
    },
    {
      q: 'რომელ ფორმატში ჯობს AI პასუხის მოთხოვნა API-ში?',
      options: ['JSON', 'MP3', 'PNG', 'EXE'],
      answer: 0,
    },
    {
      q: 'რომელი ხელსაწყო გამოიყენება AI ავტომატიზაციისთვის?',
      options: ['n8n / Make', 'Paint', 'Calculator', 'WinRAR'],
      answer: 0,
    },
  ],
  'Cloud & DevOps': [
    {
      q: 'რისთვის გამოიყენება Docker?',
      options: ['აპლიკაციის კონტეინერში გასაშვებად ყველგან ერთნაირად', 'ლოგოების დასახატად', 'ვიდეო მონტაჟისთვის', 'ტექსტის თარგმნისთვის'],
      answer: 0,
    },
    {
      q: 'რას ნიშნავს CI/CD?',
      options: ['კოდის ავტომატური ტესტირება და დეპლოიმენტი', 'ფერადი ინტერფეისი', 'მონაცემთა ბაზის წაშლა', 'კომპიუტერის გათიშვა'],
      answer: 0,
    },
    {
      q: 'რომელი სისტემა მართავს Docker კონტეინერების კლასტერს?',
      options: ['Kubernetes', 'Figma', 'Photoshop', 'Word'],
      answer: 0,
    },
    {
      q: 'რომელი ოპერაციული სისტემაა ყველაზე გავრცელებული სერვერებზე?',
      options: ['Linux', 'DOS', 'Symbian', 'Windows 98'],
      answer: 0,
    },
    {
      q: 'რისთვის გამოიყენება GitHub Actions?',
      options: ['ავტომატური Build/Deploy პროცესებისთვის', 'მუსიკის მოსასმენად', 'სურათების რედაქტირებისთვის', 'საიტის დიზაინისთვის'],
      answer: 0,
    },
    {
      q: 'რა არის Cloud Hosting-ის მთავარი უპირატესობა?',
      options: ['მარტივი მასშტაბირება და მაღალი ხელმისაწვდომობა', 'ინტერნეტი არ სჭირდება', 'მხოლოდ ერთ კომპიუტერზე მუშაობს', 'არ საჭიროებს კოდს'],
      answer: 0,
    },
  ],
};

export default function ProfessionQuiz() {
  const professions = Object.keys(QUIZZES);
  const [selected, setSelected] = useState(professions[0]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [finished, setFinished] = useState(false);

  const questions = QUIZZES[selected];
  const current = questions[index];

  const selectProfession = (prof) => {
    setSelected(prof);
    setIndex(0);
    setScore(0);
    setChosen(null);
    setFinished(false);
  };

  const handleAnswer = (optIdx) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    if (optIdx === current.answer) {
      setScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setChosen(null);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 print:hidden">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
          <Brain className="h-5 w-5 text-sky-400" />
          პროფესიის ქვიზი (შეამოწმე ცოდნა)
        </h2>
        <button
          type="button"
          onClick={() => selectProfession(selected)}
          className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          თავიდან
        </button>
      </div>

      {/* Profession buttons */}
      <div className="mt-4 flex flex-wrap gap-2">
        {professions.map((prof) => (
          <button
            key={prof}
            type="button"
            onClick={() => selectProfession(prof)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              selected === prof
                ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/30'
                : 'border border-slate-700 bg-slate-950/60 text-slate-300 hover:border-sky-500/50 hover:text-white'
            }`}
          >
            {prof}
          </button>
        ))}
      </div>

      {/* Quiz body */}
      <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
        {finished ? (
          <div className="flex flex-col items-center py-4 text-center">
            <Trophy className="h-10 w-10 text-amber-400" />
            <h3 className="mt-3 text-xl font-bold text-white">
              შედეგი: {score} / {questions.length}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {score === questions.length
                ? `ბრავო! ${selected}-ის კითხვებს სრულად უპასუხე! 🎉`
                : 'კარგი შედეგია! სცადე თავიდან ან აირჩიე სხვა პროფესია.'}
            </p>
            <button
              type="button"
              onClick={() => selectProfession(selected)}
              className="mt-4 rounded-xl bg-sky-500 px-5 py-2 text-xs font-semibold text-white hover:bg-sky-400"
            >
              კიდევ ერთხელ ცდა
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs font-medium text-sky-400">
              {selected} · კითხვა {index + 1} / {questions.length}
            </p>
            <h3 className="mt-2 text-base font-bold text-white">{current.q}</h3>

            <div className="mt-4 space-y-2">
              {current.options.map((opt, idx) => {
                const isCorrect = idx === current.answer;
                const isPicked = idx === chosen;
                let style =
                  'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-sky-500/60';
                if (chosen !== null) {
                  if (isCorrect) style = 'border-emerald-500 bg-emerald-500/15 text-emerald-200';
                  else if (isPicked) style = 'border-rose-500 bg-rose-500/15 text-rose-200';
                  else style = 'border-slate-800 bg-slate-900/40 text-slate-500';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    disabled={chosen !== null}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm transition ${style}`}
                  >
                    <span>{opt}</span>
                    {chosen !== null && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                    {chosen !== null && isPicked && !isCorrect && <XCircle className="h-4 w-4 shrink-0 text-rose-400" />}
                  </button>
                );
              })}
            </div>

            {chosen !== null && (
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={nextQuestion}
                  className="rounded-xl bg-sky-500 px-5 py-2 text-xs font-semibold text-white hover:bg-sky-400"
                >
                  {index + 1 >= questions.length ? 'შედეგის ნახვა' : 'შემდეგი კითხვა →'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
