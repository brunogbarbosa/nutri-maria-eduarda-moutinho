import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Saúde digestiva", detail: "Um dos focos do atendimento: olhar para a digestão e para a relação com os alimentos com critério.", Icon: LeafIcon },
  { title: "Recomposição corporal", detail: "O outro foco do consultório: recomposição corporal conduzida de forma individualizada, sem promessas prontas.", Icon: MotionIcon },
  { title: "Compreensão e individualidade", detail: "Nutrição para quem valoriza compreensão, critério e individualidade: cada atendimento parte da sua realidade.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Compreensão,<br /><em>critério e cuidado.</em></h2>
          <p className={styles.note} data-reveal>No consultório da Maria Eduarda, saúde digestiva e recomposição corporal são conduzidas com compreensão, critério e individualidade.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
