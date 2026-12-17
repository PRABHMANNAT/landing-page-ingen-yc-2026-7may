const groups={
 Product:[["Features","/features"],["Pricing","/pricing"],["Students","/students"],["Book a demo","/book-demo"],["Join early access","/signup"]],
 Company:[["About","/about"],["Changelog","/changelog"],["Contact","mailto:contact@ingenworkspace.com"]],
 Resources:[["Docs","/resources"],["Try the live preview","/demo"],["Trust","/trust"],["Help","/resources/help"]],
 Legal:[["Privacy","/privacy"],["Terms","/terms"],["Cookies","/cookies"],["Refunds","/refunds"],["Accessibility","/accessibility"]]
}
export default function Footer(){return <footer><div className="wrap"><div className="footgrid">{Object.entries(groups).map(([title,items])=><div key={title}><p className="label">{title}</p>{items.map(([name,url])=><a key={url} href={url}>{name}</a>)}</div>)}</div>
<svg className="wordmark" viewBox="0 0 1000 212" role="img" aria-label="iNGEN"><text x="-12" y="202" fontSize="293" fontWeight="700" letterSpacing="-18" textLength="1015" lengthAdjust="spacingAndGlyphs">iNGEN</text></svg>
<p className="label">© iNGEN Labs Pty Ltd</p></div></footer>}
