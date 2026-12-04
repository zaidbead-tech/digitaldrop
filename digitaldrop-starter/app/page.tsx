export default function Home() {
  return (
    <main className="shell">
      <nav className="nav"><div className="brand"><span className="mark">D</span> DigitalDrop</div><span className="tag">WHOP APP · BETA</span></nav>
      <section className="hero">
        <p className="eyebrow">DIGITAL DELIVERY, SIMPLIFIED</p>
        <h1>Sell files.<br/><em>Deliver instantly.</em></h1>
        <p className="intro">A secure delivery app for digital products purchased through Whop. Buyers receive a download button after their payment is verified.</p>
        <div className="panel">
          <div className="fileicon">ZIP</div>
          <div className="fileinfo"><strong>Your digital product</strong><small>PDF · ZIP · Templates</small></div>
          <span className="status">Protected</span>
          <button disabled>Download unlocks after verified payment</button>
        </div>
        <p className="note">Preview only — connect Whop OAuth, payment webhooks, storage and a database before enabling downloads.</p>
      </section>
      <footer>DigitalDrop · Built for the Whop App Store</footer>
    </main>
  );
}
