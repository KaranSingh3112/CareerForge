function FeatureCard({title, description}){
    return(
        <article className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold text-violet-300">{title}</h2>
            <p className="mt-2 text-slate-300">{description}</p>
        </article>
    )
}
export default FeatureCard;