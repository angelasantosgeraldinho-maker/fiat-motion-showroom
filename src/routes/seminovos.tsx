import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowUpRight, CarFront, MessageCircle } from 'lucide-react';
import { RouteError } from '@/components/fancar/layout';
import { VehicleCard } from '@/components/fancar/vehicle-card';
import { catalogQuery } from '@/lib/catalog.functions';
import { pageHead, whatsappUrl } from '@/lib/catalog';
export const Route=createFileRoute('/seminovos')({loader:({context})=>context.queryClient.ensureQueryData(catalogQuery('seminovo')),head:()=>pageHead('Seminovos','Consulte os seminovos da Fancar. Fale com a equipe para conhecer unidades, quilometragem, histórico e condições.'),component:UsedVehicles,errorComponent:RouteError});
function UsedVehicles(){const {data}=useSuspenseQuery(catalogQuery('seminovo'));return <main id="main-content" className="page-container catalog-page"><span className="eyebrow">NOVAS HISTÓRIAS, OUTROS CAMINHOS</span><h1>O próximo pode<br/>ser um seminovo.</h1><p className="page-intro">Uma boa escolha começa com informação e uma conversa.</p>{data.length?<div className="vehicle-grid">{data.map(v=><VehicleCard key={v.id} vehicle={v}/>)}</div>:<section className="empty-state used-empty"><CarFront size={44}/><h2>Consulte nossos seminovos</h2><p>Ainda não há unidades publicadas neste catálogo. Nossa equipe pode informar o estoque atual, fotos reais, quilometragem e histórico de cada veículo.</p><a className="button primary" href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> Consultar seminovos</a><a className="text-link" href="https://seminovos.fancar.com.br/" target="_blank" rel="noopener noreferrer">Visitar o site oficial de seminovos <ArrowUpRight size={16}/></a></section>}</main>;}
