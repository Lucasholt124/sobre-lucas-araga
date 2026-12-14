import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Check, Github, Instagram, Linkedin, Mail, MapPin, MessageCircle, Plus } from 'lucide-react';
import './styles.css';

const instagram = 'https://www.instagram.com/lucas.aragaotm/';
const whatsapp = (message: string) => 'https://wa.me/5579999383543?text=' + encodeURIComponent(message);
const quote = whatsapp('Olá, Lucas! Vi seus projetos e gostaria de pedir um orçamento para um site.');
const external = { target: '_blank', rel: 'noopener noreferrer' };
const projects = [
  {
    name: 'IT Job Consulting', kind: 'Site institucional', origin: 'Cliente', id: 'itjob',
    description: 'Empresas conhecem os serviços de recrutamento em tecnologia e podem falar com a equipe da IT Job.',
    url: 'https://itjob.com.br/',
  },
  {
    name: 'Tangará', kind: 'Materiais de construção', origin: 'Demonstração', id: 'tangara',
    description: 'Quem está reformando pode testar cores na parede, conhecer os setores da loja e pedir um orçamento.',
    url: 'https://tangara-one.vercel.app/',
  },
  {
    name: 'MóveisStore', kind: 'Loja virtual', origin: 'Demonstração', id: 'moveis',
    description: 'O visitante pode explorar os móveis por categoria, conferir os detalhes de cada peça e montar seu carrinho.',
    url: 'https://new-ecomerce-gules.vercel.app/',
  },
  {
    name: 'CarreiraIA', kind: 'Plataforma de carreira', origin: 'Cliente', id: 'entrevistas',
    description: 'Criei para a IT Job um espaço onde o candidato pratica entrevistas e recebe orientações sobre as respostas.',
    url: 'https://carreiraia.com.br/simulador-de-entrevista',
  },
  {
    name: 'Barbearia', kind: 'Serviços locais', origin: 'Demonstração', id: 'barbearia',
    description: 'Antes da visita, o cliente confere os cortes, os preços e os horários de atendimento pelo celular.',
    url: 'https://barbearia-self-alpha.vercel.app/',
  },
  {
    name: 'Freelinnk', kind: 'Página de links', origin: 'Projeto próprio', id: 'freelinnk',
    description: 'Criei o Freelinnk para reunir produtos, contatos e redes sociais em um único link na bio do Instagram.',
    url: 'https://freelinnk.com/',
  },
];
const filters = [
  { value: '', label: 'Todos' },
  { value: 'Cliente', label: 'Para clientes' },
  { value: 'Demonstração', label: 'Demonstrações' },
  { value: 'Projeto próprio', label: 'Projeto próprio' },
];

function Gallery() {
  const [filter, setFilter] = useState('');
  const visible = projects.filter(p => !filter || p.origin === filter);
  return (
    <section id="projetos" className="projects" aria-labelledby="gallery">
      <div className="wrap">
        <div className="section-head">
          <h2 id="gallery">Projetos <em>no ar.</em></h2>
          <div className="filters" role="group" aria-label="Filtrar projetos">
            {filters.map(item => <button key={item.label} aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}>{item.label}</button>)}
          </div>
        </div>
        <div className="grid" aria-live="polite">
          {visible.map(p => (
            <a {...external} key={p.id} className="project" href={p.url} aria-label={'Abrir site de ' + p.name + ' em nova aba'}>
              <div className={'frame ' + p.id}>
                <div className="screen"><div className="browser"><i/><i/><i/></div>
                  <img src={'/images/' + p.id + '.jpg'} loading="lazy" width="1400" height="820" alt={'Página de ' + p.name}/>
                </div>
              </div>
              <div className="meta">{p.kind} <span>·</span> {p.origin}</div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <span className="visit">Visitar site <ArrowUpRight size={16}/></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const goals = [
  ['Receber orçamentos', 'Seu cliente escolhe o serviço, informa o que precisa e abre o WhatsApp com o pedido preenchido.', 'receber pedidos de orçamento pelo WhatsApp'],
  ['Mostrar produtos', 'Um catálogo com fotos e opções por categoria. A pessoa escolhe o produto e pergunta sobre ele direto no WhatsApp.', 'mostrar meus produtos em um catálogo'],
  ['Apresentar minha empresa', 'Uma página com seu trabalho, fotos, horários, localização e um botão para conversar com sua equipe.', 'apresentar minha empresa na internet'],
  ['Vender online', 'Uma loja com carrinho e pagamento. Vamos conversar sobre seus produtos, as formas de entrega e como você quer receber.', 'vender meus produtos online'],
];
function Suggestion() {
  const [selected, setSelected] = useState(0);
  return <section className="suggestion" id="servicos" aria-labelledby="goal">
    <div className="wrap split">
      <div><h2 id="goal">O que você quer<br/><em>facilitar?</em></h2>
        <div className="options" role="group" aria-label="Escolha seu objetivo">
          {goals.map(([label], i) => <button key={label} aria-pressed={selected===i} onClick={() => setSelected(i)}>
            <Check size={16} aria-hidden="true"/>{label}</button>)}
        </div>
      </div>
      <div className="idea">
        <span className="label">Uma ideia para o seu site</span>
        <p aria-live="polite" key={selected}>{goals[selected][1]}</p>
        <a className="button light" {...external} href={whatsapp('Oi, Lucas! Vi seu portfólio e quero um site para ' + goals[selected][2] + '. Podemos conversar sobre o orçamento?')}>
          <MessageCircle size={20}/> Conversar sobre essa ideia
        </a>
      </div>
    </div>
  </section>;
}

const questions = [
  ['Como a gente começa?', 'Me conte pelo WhatsApp o que você vende e como seus clientes chegam até você. Se tiver um Instagram da empresa, pode mandar o perfil. A partir daí, combinamos o que o site precisa ter.'],
  ['Quanto custa e o que está incluído?', 'Depende do tamanho do site e das funções que você precisa. Antes de começar, te passo por escrito o que vou entregar, o prazo e o valor. Se houver custos de domínio, hospedagem ou manutenção, eles ficam separados na proposta.'],
  ['Posso ver como ficou antes de publicar?', 'Sim. Você recebe um link para ver a página no celular ou no computador. A gente revisa as informações e ajusta os detalhes combinados antes de colocar o site no ar.'],
  ['E se eu precisar mudar algo depois?', 'Se os produtos ou horários mudam com frequência, podemos incluir um painel para você atualizar. Se preferir que eu cuide dos ajustes, combinamos o que entra na manutenção.'],
];
function Brand() {
  return <a href="#inicio" className="brand" aria-label="Lucas Aragão, início">
    <svg width="37" height="34" viewBox="0 0 38 34" aria-hidden="true">
      <path fill="currentColor" d="M7 2h7L8 25h6l-3.8 7H0L7 2ZM13 32 27 2h7l4 30h-7l-.7-6h-7L21 32h-8Zm12.8-12h4L29 12Z" fillRule="evenodd"/>
    </svg>Lucas Aragão</a>;
}

function App() {
  return <>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <header id="inicio" className="wrap">
      <Brand/>
      <nav aria-label="Menu">
        <a href="#projetos">Projetos</a>
        <a href="#servicos">Serviços</a>
        <a href="#sobre">Sobre mim</a>
      </nav>
      <a className="nav-contact" {...external} href={quote}>WhatsApp <ArrowUpRight size={17}/></a>
    </header>
    <main id="conteudo">
      <section className="hero wrap" aria-labelledby="title">
        <div className="headline">
          <p className="location"><MapPin size={16}/> Ribeirópolis, Sergipe</p>
          <h1 id="title">Crio sites para<br/><em>o seu negócio.</em></h1>
        </div>
        <div className="portrait">
          <svg className="doodle" viewBox="0 0 90 86" fill="none" aria-hidden="true">
            <path d="M11 44Q39 42 58 54M33 10Q57 24 69 42M70 4Q78 15 80 30" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
          </svg>
          <figure className="photo">
            <img src="/images/lucas.jpg" width="460" height="460" alt="Lucas Aragão, criador de sites em Sergipe" fetchPriority="high"/>
            <figcaption><span>Lucas Aragão</span>
              <a href={instagram} {...external} aria-label="Instagram de Lucas Aragão"><Instagram size={20}/></a>
            </figcaption>
          </figure>
        </div>
        <div className="pitch">
          <p>Seus clientes podem conhecer seu trabalho, escolher produtos e pedir orçamento pelo WhatsApp. Tudo pelo mesmo link.</p>
          <div className="actions">
            <a className="button" {...external} href={quote}><MessageCircle size={20}/> Pedir orçamento</a>
            <a className="link" href="#projetos">Ver projetos <ArrowDown size={18}/></a>
          </div>
          <p className="note">Da primeira conversa à publicação, você fala direto comigo.</p>
        </div>
      </section>
      <Gallery/>
      <Suggestion/>
      <section className="wrap split about" id="sobre" aria-label="Sobre mim e perguntas frequentes">
        <div className="bio">
          <div className="author"><img src="/images/lucas.jpg" width="64" height="64" alt=""/><div><strong>Lucas Aragão</strong><span>Criador de sites em Sergipe</span></div></div>
          <h2>Um pouco <em>sobre mim.</em></h2>
          <p>Sou de Ribeirópolis e me formei em Análise e Desenvolvimento de Sistemas. Comecei fazendo sites como freelancer. Depois criei o Freelinnk e desenvolvi o site da IT Job e a plataforma CarreiraIA.</p>
          <p>Quando converso com um comerciante, gosto de perguntar o que os clientes mais pedem pelo WhatsApp. É daí que tiro as primeiras ideias para o site.</p>
          <div className="social">
            <a href={instagram} {...external}><Instagram/> Instagram</a>
            <a href="https://www.linkedin.com/in/lucasaragao-dev/" {...external}><Linkedin/> LinkedIn</a>
            <a href="https://github.com/Lucasholt124" {...external}><Github/> GitHub</a>
          </div>
        </div>
        <div id="duvidas"><h2>Como funciona</h2>
          {questions.map(([q,a]) => <details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>)}
        </div>
      </section>
    </main>
    <footer>
      <div className="wrap">
        <div className="call">
          <h2>Vamos falar do <em>seu site?</em></h2>
          <a className="button" {...external} href={quote}>Chamar no WhatsApp <ArrowRight size={19}/></a>
        </div>
        <div className="bottom">
          <Brand/>
          <a href="mailto:lucatavares321@hotmail.com"><Mail size={17}/> lucatavares321@hotmail.com</a>
          <a href="#inicio">Voltar ao topo <ArrowUp size={16}/></a>
        </div>
      </div>
    </footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<App/>);
