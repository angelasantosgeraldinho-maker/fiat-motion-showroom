import { localImage } from '@/lib/catalog';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { priceLabel, type Vehicle } from '@/lib/catalog';
export function VehicleCard({ vehicle }: {vehicle: Vehicle}) {
 return <article className="vehicle-card"><Link className="vehicle-card-image" to="/veiculos/$slug" params={{slug:vehicle.slug}} aria-label={`Conhecer Fiat ${vehicle.model} ${vehicle.model_year}`}><span className="vehicle-tag">{vehicle.category==='novo'?'0 KM':'SEMINOVO'} · {vehicle.model_year}</span><img src={localImage(vehicle.image_url)} alt={`Fiat ${vehicle.model} — imagem oficial de referência`} loading="lazy" width="1120" height="650"/></Link><div className="vehicle-card-body"><div className="vehicle-card-title"><div><span className="eyebrow">FIAT</span><h3>{vehicle.model}</h3></div><span className="year">{vehicle.model_year}</span></div><p className="version-line">{vehicle.version ?? 'Versões e condições sob consulta'}</p><div className="card-bottom"><div><span>Preço</span><strong>{priceLabel(vehicle.price_cents)}</strong></div><Link className="card-arrow" to="/veiculos/$slug" params={{slug:vehicle.slug}} aria-label={`Ver detalhes de ${vehicle.model}`}><ArrowUpRight size={22}/></Link></div></div></article>;
}
