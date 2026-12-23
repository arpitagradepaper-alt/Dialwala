import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import { Reveal } from "../components/ui.jsx";

const posts = {
  "follow-up-leads": ["Why quick lead follow-up matters", "Real estate", "A simple habit that helps you lose fewer enquiries.", [
    ["Call while interest is fresh", "A person who just enquired remembers your project. After a few days they may have spoken to someone else."],
    ["Ask only what matters", "Budget, location and visit time are enough for a first call."],
    ["Write down the next step", "End every call with a clear action, such as a site visit or a callback."],
  ]],
  "good-call-script": ["How to write a good call script", "Calling tips", "Keep it short, clear and polite.", [
    ["Introduce yourself first", "Say who is calling, for which business, and that it is an AI assistant."],
    ["One question at a time", "Short questions are easier to answer on the phone."],
    ["Respect a no", "If the person is not interested, thank them and do not call again."],
  ]],
  "clean-contact-list": ["Prepare a clean contact list", "Getting started", "Check your CSV before you start a campaign.", [
    ["One number per row", "Keep the name and mobile number in separate columns."],
    ["Remove duplicates", "Nobody likes getting the same call twice."],
    ["Check consent", "Upload only people who agreed to hear from your business, and follow DND rules."],
  ]],
};

export default function Blog() {
  const { slug } = useParams();
  const post = slug ? posts[slug] : null;
  if (slug && !post) return <Navigate to="/blog" replace />;

  if (post) {
    const [title, tag, intro, parts] = post;
    return (
      <>
        <PageHero key={slug} eyebrow={tag} title={<span className="grad-text">{title}</span>} text={intro} />
        <section className="section">
          <div className="container" style={{ maxWidth: 800 }}>
            {parts.map(([h, p]) => (
              <div className="card" key={h} style={{ marginBottom: 16, padding: 28 }}><h3>{h}</h3><p>{p}</p></div>
            ))}
            <Link to="/blog" className="btn btn-outline">Back to Blog</Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero eyebrow="Blog" title={<>Tips for <span className="grad-text">better calling</span></>} text="Simple guides for small business owners." />
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {Object.entries(posts).map(([k, [title, tag, intro]], i) => (
              <Reveal key={k} delay={i * 0.1}>
                <div className="card usecase">
                  <div className="icon-box"><BookOpen size={24} /></div>
                  <small>{tag}</small>
                  <h3>{title}</h3>
                  <p>{intro}</p>
                  <Link to={"/blog/" + k} className="link-arrow">Read more <ArrowRight size={16} /></Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
