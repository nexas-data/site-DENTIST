// Pornește pagina în browser. Next.js face HTML-ul la build, iar aici Preact îl preia (un înlocuitor mic pentru React,
// ca telefonul să nu descarce și să ruleze routerul Next.js). Se împachetează în scripts/build-artifact.mjs.
import { hydrateRoot } from 'react-dom/client';
import Acasa from '../components/Acasa';
import Articol from '../components/Articol';

const app = document.getElementById('app')!;
const slug = app.dataset.articol;
hydrateRoot(app, slug ? <Articol slug={slug} /> : <Acasa />);
