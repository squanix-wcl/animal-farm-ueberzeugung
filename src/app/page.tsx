import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GradeDecision } from "@/components/grade-decision";
import { BookOpen, Quote, PawPrint, Megaphone } from "lucide-react";

const characters = [
  {
    name: "Old Major",
    role: "Der alte Eber",
    take:
      "Hält am Anfang eine große Rede, dass alle Tiere frei sein sollen. Dann stirbt er aber schnell und kriegt gar nicht mehr mit, dass alles schiefgeht.",
  },
  {
    name: "Napoleon",
    role: "Der Boss",
    take:
      "Das Schwein, das am Ende der Chef ist. Er diskutiert nicht, er macht einfach alle weg, die was anderes sagen. Er hat sogar eigene Hunde, die für ihn aufpassen. Echt fies.",
  },
  {
    name: "Snowball",
    role: "Der mit den Ideen",
    take:
      "Das andere Schwein. Er hat gute Ideen, zum Beispiel die Windmühle. Aber Napoleon mag ihn nicht und jagt ihn von der Farm. Eigentlich schade.",
  },
  {
    name: "Squealer",
    role: "Die Stimme",
    take:
      "Der redet die ganze Zeit und macht alles Schlechte irgendwie gut. Wenn eine Regel geändert wird, erzählt er den anderen, sie hätten sich nur falsch erinnert. So funktioniert Propaganda.",
  },
  {
    name: "Boxer",
    role: "Das Pferd",
    take:
      "„Ich werde härter arbeiten.“ Boxer arbeitet am meisten und ist super treu. Am Ende verkaufen sie ihn aber, als er nicht mehr kann. Das ist echt traurig.",
  },
  {
    name: "Die Schafe",
    role: "Die Mitläufer",
    take:
      "„Vier Beine gut, zwei Beine schlecht.“ Die denken nicht selbst, die plappern nur nach. Immer wenn jemand was Kritisches fragt, schreien sie einfach ihren Spruch.",
  },
];

const themes = [
  {
    title: "Macht verändert",
    text:
      "Am Anfang kämpfen die Schweine gegen den Bauern. Am Ende laufen sie selbst auf zwei Beinen rum und tragen seine Kleidung. Es hat sich also nichts geändert, nur der Chef.",
  },
  {
    title: "Mit Worten kann man tricksen",
    text:
      "Es gibt sieben Regeln auf der Farm. Die Schweine ändern sie heimlich, Stück für Stück, bis sie das Gegenteil bedeuten. Wer bestimmt, was gesagt wird, hat die Macht.",
  },
  {
    title: "Es geht nicht echt um Tiere",
    text:
      "Orwell hat das Buch 1945 geschrieben. Eigentlich geht es um die Russische Revolution. Man kann es aber auch auf andere Sachen übertragen, wo am Ende ein paar Leute mehr dürfen als der Rest.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-16">
      {/* Kopf */}


      {/* Hero */}
      <section className="mt-12 sm:mt-16">
        <h1 className="mt-6 font-mono text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
          Animal
          <br />
          Farm
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Eine Geschichte über Tiere, die ihre Farm selbst übernemen und über
          alles, was danach schiefläuft.
        </p>

        <div className="mt-8 rounded-xl border border-primary/30 bg-card p-5 text-card-foreground shadow-sm">
          <p className="text-[15px] leading-relaxed">
            Hallo Frau Harth. Ich steh gerade auf einer <strong>3,5 😠</strong> und
            Sie haben gesagt, ich soll mir was überlegen, damit Sie mir die{" "}
            3 geben. Ich bin ehrlich: Ich hab nicht das ganze
            Buch gelesen, sondern eine Zusammenfassung. Aber ich hab mich echt
            damit beschäftit und diese Seite zeigt, das ich trotzdem
            verstanden hab, worum es geht. Lesen Sie einfach bis nach unten. Da
            wartet eine Entscheidung auf Sie. (Hoffentlich eine Gute (: )
          </p>
          <p className="mt-3 font-mono text-sm text-muted-foreground">
            – Lukas, R10C
          </p>
        </div>
      </section>

      <Separator className="my-14" />

      {/* Worum geht's */}
      <section>
        <h2 className="flex items-center gap-2 text-2xl font-bold sm:text-3xl">
          <PawPrint className="size-6 text-primary" />
          Worum es geht
        </h2>
        <p className="mt-4 leading-relaxed">
          Die Tiere auf der Farm haben keine Lust mehr, dass der Bauer Mr. Jones
          sie schlecht behandelt. Also jagen sie ihn weg und machen alles
          selbst. Die Regel ist einfach: <em>Alle Tiere sind gleich.</em> Am
          Anfang klappt das auch. Aber dann merken die Schweine, dass sie
          schlauer sind, und holen sich nach und nach alles: das beste Essen,
          das Haus, die Macht. Den anderen erzählen sie, das wäre alles gut für
          sie. Am Ende sind die Schweine genauso schlimm wie die Menschen, die
          sie vorher weggejagt haben.
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Auf dem Cover steht zwar „Ein Märchen“, aber schon die Zusammenfassung
          ist echt düster. Das fand ich aber gut, weil es einen zum Nachdenken
          bringt.
        </p>
      </section>

      <Separator className="my-14" />

      {/* Figuren */}
      <section>
        <h2 className="text-2xl font-bold sm:text-3xl">Wer ist wer</h2>
        <p className="mt-2 text-muted-foreground">
          Die wichtigsten Figuren – und was ich von ihnen halte.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {characters.map((c) => (
            <Card key={c.name} className="gap-3 py-5">
              <CardHeader className="px-5">
                <CardTitle className="flex items-center justify-between font-mono text-lg">
                  {c.name}
                  <Badge variant="outline" className="font-normal">
                    {c.role}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="px-5">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {c.take}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="my-14" />

      {/* Zitat */}
      <section className="relative">
        <Quote className="size-8 text-primary/60" />
        <blockquote className="mt-3 font-mono text-2xl font-bold leading-snug sm:text-3xl">
          „All animals are equal, but some animals are more equal than others.“
        </blockquote>
        <p className="mt-3 text-sm text-muted-foreground">
          „Alle Tiere sind gleich, aber manche Tiere sind gleicher als andere.“
        </p>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          Das ist der bekannteste Satz aus dem Buch. Eigentlich heißt es ja,
          dass alle gleich siind. Aber „gleicher“ gibt es gar nicht und genau
          das ist der Trick. Wenn die Regeln keinen Sinn mehr ergeben und keiner
          was sagen darf, dann weiß man, wer wirklich bestimmt.
        </p>
      </section>

      <Separator className="my-14" />

      {/* Themen */}
      <section>
        <h2 className="flex items-center gap-2 text-2xl font-bold sm:text-3xl">
          <Megaphone className="size-6 text-primary" />
          Die wichtigsten Themen
        </h2>
        <div className="mt-6 space-y-5">
          {themes.map((t) => (
            <div key={t.title} className="border-l-2 border-primary/50 pl-4">
              <h3 className="font-mono font-bold">{t.title}</h3>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                {t.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Separator className="my-14" />

      {/* Mein Fazit + Plädoyer */}
      <section>
        <h2 className="text-2xl font-bold sm:text-3xl">
          Warum ich die 3 verdient hab
        </h2>
        <p className="mt-4 leading-relaxed">
          Ich sag nicht das ich immer der beste Schüler war 
          oder nie gestört habe aber im Grunde bin ich eigentlich ganz lieb ._. 
          Deshalb 3 Gründe warum ich die 3 verdient habe:
        </p>
        <ul className="mt-5 space-y-3">
          {[
            "Ich bin ehrlich, ich habe das Buch nicht gelesen, aber ich habe es verstanden und konnte mir eine eigene Meinung bilden. Sowas ist im späteren Leben auch wichtig, eine Zusammenfassung verstehen und beurteilen zu können. (Vorallem weil ich mal zur Polizei möchte)=",
            "Ich kann erklären, worum es geht: Macht, Propaganda und wie aus „alle sind gleich“ langsam „manche sind gleicher“ wird.",
            "Ich hab mir die Arbeit gemacht und das hier gebaut. (Es ist grad 22:01 Uhr und ich bin immernoch nicht fertig 😅)",
          ].map((point, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-1 font-mono text-sm font-bold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-primary/30 bg-card p-5 text-card-foreground shadow-sm">
          <p className="leading-relaxed">
            Und es geht mir nicht nur um eine bessere Note. Ich will später{" "}
            mal zur Polizei. Da braucht man Englisch
            wenn man mit Leuten redet, die kein Deutsch können, und auch beim
            Einstellungstest. Eine 3 in Englisch ist für mich
            also wichtig für meinen späteres Leben.
          </p>
          <p className="mt-3 leading-relaxed">
            Und noch was: Das hier ist mein Abschlusszeugnis.
            Danach bin ich fertig mit der Schule. Das ist also meine{" "}
            <strong>letzte Englischnote überhaupt</strong>  die bleibt für immer
            so. Eine zweite Chance gibt es nicht mehr.
          </p>
        </div>

        <p className="mt-6 leading-relaxed text-muted-foreground">
          
        </p>
      </section>

      <Separator className="my-14" />

      {/* Entscheidung */}
      <section className="rounded-2xl border border-primary/30 bg-card p-8 shadow-sm">
        <GradeDecision />
      </section>

      <footer className="mt-14 text-center font-mono text-xs text-muted-foreground">

      </footer>
    </main>
  );
}
