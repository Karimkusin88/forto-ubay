"use client";
import { RUANG } from "../ruang";
import { CIBURIAL } from "../ciburial";

export default function Home() {
	return (
		<main>


<header>
<div className="nama">Ubay Rahmat<br />Hidayat</div>
<nav>
<a href="#karya">Karya</a>
<a href="#tentang">Tentang</a>
<a href="#kontak">Kontak</a>
</nav>
</header>

<div className="pembuka">
<img src="/image/ubay1.jpg" alt="Ubay Rahmat Hidayat di teras rumahnya" />
<div>
<p className="kalimat">Saya membangun <strong>ruang</strong>, <strong>kampung</strong>, dan <strong>produk digital</strong>.</p>
<p className="lokasi">Garut, Jawa Barat</p>
</div>
</div>

<div className="marquee" aria-hidden="true"><div className="marquee-isi"><span>Ubay Rahmat Hidayat — </span><span>Ubay Rahmat Hidayat — </span></div></div>

<div id="karya">
<div className="reveal panel kanan">
<img src={RUANG} alt="Ruang hasil pekerjaan interior" />
<div className="keterangan">
<h3>IYS Works</h3>
<div>
<p>Perusahaan interior yang saya dirikan pada 2021. Partisi, plafon, dan kelistrikan untuk kantor, ruang usaha, dan pabrik di Jabodetabek dan Jawa Barat.</p>
<a href="https://www.iys.works">www.iys.works</a>
</div>
</div>
</div>

<div className="reveal panel kiri">
<img src={CIBURIAL} alt="Website Ciburial Eco-Digital Village" />
<div className="keterangan">
<h3>Ciburial Eco-Digital Village</h3>
<div>
<p>Website kampung saya di Bungbulang, Garut. Transparansi dana, bank sampah digital, marketplace warga, dan layanan kampung dalam satu tempat.</p>
<a href="https://www.ciburial.my.id">www.ciburial.my.id</a>
</div>
</div>
</div>
</div>

<div className="reveal segmen">
<h2>Eksperimen digital</h2>
<ul className="daftar">
<li><span className="kiri"><img src="/image/projects/ubay_web/robinhood-staking.jpg" alt="" />Robinhood Staking Dashboard</span> <span>Dashboard staking Web3</span></li>
<li><span className="kiri"><img src="/image/projects/ubay_web/robinhood-dex.jpg" alt="" />Robinhood DEX</span> <span>Antarmuka bursa terdesentralisasi</span></li>
<li><span className="kiri"><img src="/image/projects/ubay_web/robinhood-leaderboard.jpg" alt="" />Robinhood Leaderboard</span> <span>Gamifikasi aktivitas on-chain</span></li>
<li><span className="kiri"><img src="/image/projects/ubay_web/kampung-web3.jpg" alt="" />Kampung Web3 App</span> <span>Komunitas Web3 untuk warga kampung</span></li>
<li><span className="kiri"><img src="/image/projects/ubay_web/x1-greenpulse.jpg" alt="" />X1 GreenPulse</span> <span>Web3 untuk keberlanjutan lingkungan</span></li>
</ul>
</div>

<div className="reveal segmen" id="tentang">
<h2>Tentang saya</h2>
<div className="tentang">
<img src="/image/ubay3.jpg" alt="Ubay di samping lampu bulan buatannya" />
<div>
<p>Saya mulai dari lapangan: mengukur ruangan, memasang partisi, menarik kabel. Dari situ saya belajar pekerjaan yang baik itu soal ketelitian dan tanggung jawab.</p>
<p>Cara berpikir yang sama saya bawa ke dunia digital, untuk perusahaan saya, kampung saya, dan eksperimen saya sendiri.</p>
</div>
</div>
</div>

<footer id="kontak">
<h2>Punya ruang yang mau dibangun, atau produk digital yang mau dibuat?</h2>
<div className="kontak-baris">
<img className="foto-bulat" src="/image/ubay1.jpg" alt="Ubay Rahmat Hidayat" />
<a className="email" href="mailto:ubayrahmat@iys.works">ubayrahmat@iys.works</a>
<a className="tombol-lingkaran" href="mailto:ubayrahmat@iys.works">Hubungi saya</a>
</div>
<div className="bawah">
<span>Ubay Rahmat Hidayat, Garut, Jawa Barat</span>
<span>
<a href="https://github.com/Karimkusin88">GitHub</a>
<a href="https://instagram.com/ubayhidayat71">Instagram</a>
</span>
</div>
</footer>



			<script dangerouslySetInnerHTML={{__html:`(function(){document.documentElement.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('terlihat');io.unobserve(e.target);}})},{threshold:.12});document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});})();`}} />
			<style jsx>{`
*{box-sizing:border-box;margin:0}
body{background:#fff;color:#111;font-family:"Inter Tight",Helvetica,Arial,sans-serif}
header{display:flex;justify-content:space-between;align-items:flex-start;padding:64px 8vw 0}
header .nama{font-size:32px;font-weight:800;letter-spacing:-.02em;line-height:1.1}
header nav{display:flex;gap:36px;padding-top:8px}
header nav a{color:#111;text-decoration:none;font-size:15px}
.pembuka{display:grid;grid-template-columns:1fr 1fr;gap:6vw;padding:12vh 8vw 10vh;align-items:end}
.pembuka img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}
.pembuka .kalimat{font-size:clamp(25px,2.7vw,37px);font-weight:300;line-height:1.3;letter-spacing:-.01em;padding-bottom:12px}
.pembuka .kalimat strong{font-weight:800}
.pembuka .lokasi{margin-top:36px;color:#888;font-size:15px}
.panel{margin-bottom:16vh}
.panel img{display:block;width:60vw;height:62vh;object-fit:cover}
.panel.kanan img{margin-left:auto}
.panel.kiri img{width:40vw;height:auto;aspect-ratio:4/5;object-position:center top}
.panel .keterangan{display:grid;grid-template-columns:1fr 1.6fr;gap:6vw;padding:48px 8vw 0}
.panel h3{font-size:34px;font-weight:800;letter-spacing:-.02em}
.panel p{font-size:clamp(18px,1.9vw,25px);font-weight:300;line-height:1.45;color:#222}
.panel a{display:inline-block;margin-top:24px;color:#111;text-decoration:none;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;border-bottom:2px solid #111;padding-bottom:4px}
.segmen{padding:6vh 8vw 16vh}
.segmen h2{font-size:34px;font-weight:800;letter-spacing:-.02em;margin-bottom:56px}
.daftar{list-style:none;padding:0}
.daftar li{display:flex;justify-content:space-between;gap:32px;padding:26px 0;border-top:1px solid #e5e5e5;font-size:20px;font-weight:600}
.daftar li:last-child{border-bottom:1px solid #e5e5e5}
.daftar span{color:#888;font-size:15px;font-weight:300;text-align:right}
.tentang{display:grid;grid-template-columns:.8fr 1.2fr;gap:6vw;align-items:center}
.tentang img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}
.tentang p{font-size:clamp(18px,1.9vw,25px);font-weight:300;line-height:1.5;color:#222}
.tentang p+p{margin-top:28px}
footer{background:#111;color:#fff;padding:8vh 8vw 40px}
footer h2{font-size:clamp(34px,4.6vw,62px);font-weight:800;line-height:1.05;letter-spacing:-.02em;max-width:13em}
footer .email{display:inline-block;margin-top:44px;font-size:clamp(15px,2.2vw,26px);white-space:nowrap;font-weight:300;color:#fff;text-decoration:none;border-bottom:1px solid #555;padding-bottom:6px}
footer .bawah{margin-top:8vh;display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap;color:#888;font-size:14px}
footer .bawah a{color:#888;text-decoration:none;margin-left:28px}

.js .reveal{opacity:0;transform:translateY(36px);transition:opacity 1s cubic-bezier(.22,1,.36,1),transform 1s cubic-bezier(.22,1,.36,1)}
.js .reveal.terlihat{opacity:1;transform:none}
.js .panel img{clip-path:inset(0 0 100% 0);transform:scale(1.06);transition:clip-path 1.3s cubic-bezier(.22,1,.36,1),transform 1.6s cubic-bezier(.22,1,.36,1)}
.js .panel.terlihat img{clip-path:inset(0 0 0 0);transform:scale(1)}
.pembuka img{animation:masuk 1.4s cubic-bezier(.22,1,.36,1) both}
.pembuka .kalimat{animation:naik 1.1s .25s cubic-bezier(.22,1,.36,1) both}
.pembuka .lokasi{animation:naik 1.1s .45s cubic-bezier(.22,1,.36,1) both}
header{animation:naik 1s cubic-bezier(.22,1,.36,1) both}
@keyframes masuk{from{clip-path:inset(0 0 100% 0);transform:scale(1.06)}to{clip-path:inset(0 0 0 0);transform:scale(1)}}
@keyframes naik{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
header nav a{position:relative}
header nav a::after{content:"";position:absolute;left:0;bottom:-5px;width:100%;height:1px;background:#111;transform:scaleX(0);transform-origin:right;transition:transform .45s cubic-bezier(.22,1,.36,1)}
header nav a:hover::after{transform:scaleX(1);transform-origin:left}
.panel a{transition:opacity .3s}
.panel a:hover{opacity:.45}
.daftar li{transition:padding-left .4s cubic-bezier(.22,1,.36,1)}
.daftar li:hover{padding-left:14px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.reveal,.panel img{opacity:1;transform:none;clip-path:none}}

.marquee{overflow:hidden;padding:6vh 0 2vh;white-space:nowrap}
.marquee-isi{display:inline-flex;animation:jalan 28s linear infinite}
.marquee span{font-size:clamp(40px,5.5vw,84px);font-weight:800;letter-spacing:-.03em;line-height:1;color:#111}
@keyframes jalan{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.panel img{height:62vh}
.daftar .kiri{display:flex;align-items:center;gap:22px}
.daftar .kiri img{width:96px;height:64px;object-fit:cover;display:block}
footer{border-radius:48px 48px 0 0}
.kontak-baris{display:flex;align-items:center;gap:24px;margin-top:36px;flex-wrap:nowrap}
.foto-bulat{width:72px;height:72px;flex:none;border-radius:50%;object-fit:cover;object-position:center 30%}
footer .email{margin-top:0}
.tombol-lingkaran{margin-left:auto;width:96px;height:96px;border-radius:50%;background:#fff;color:#111;display:flex;align-items:center;justify-content:center;text-decoration:none;font-weight:600;font-size:16px;transition:transform .5s cubic-bezier(.22,1,.36,1)}
.tombol-lingkaran:hover{transform:scale(1.07)}

.band{background:#111;padding:9vh 0;display:flex;justify-content:center;gap:18px}
.strip{width:150px;height:min(62vh,560px);overflow:hidden;filter:grayscale(1) brightness(.55);transition:filter .5s,width .7s cubic-bezier(.22,1,.36,1);display:block}
.strip.aktif,.strip:hover{filter:none;width:min(480px,62vw)}
.strip img{width:100%;height:100%;object-fit:cover;display:block}
.nama-karya{display:flex;justify-content:center;gap:64px;margin-top:36px;font-size:15px;color:#555;flex-wrap:wrap;padding:0 24px;text-align:center}
.nama-karya strong{color:#111}
@media(max-width:860px){
header{padding:36px 24px 0}
header .nama{font-size:24px}
.pembuka{grid-template-columns:1fr;padding:8vh 24px}
.panel img{width:100vw;height:54vh}
.panel.kiri img{width:100vw;height:auto;aspect-ratio:4/5}
.panel .keterangan{grid-template-columns:1fr;gap:16px;padding:32px 24px 0}
.segmen{padding:4vh 24px 12vh}
.tentang{grid-template-columns:1fr}
.daftar li{flex-direction:column;gap:2px}
.daftar span{text-align:left}
footer{padding:8vh 24px 36px}
.tombol-lingkaran{width:84px;height:84px;font-size:13px;flex:none}
.foto-bulat{width:56px;height:56px}
.kontak-baris{gap:14px}
}
`}</style>
		</main>
	);
}
