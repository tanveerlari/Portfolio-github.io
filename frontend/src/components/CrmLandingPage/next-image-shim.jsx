export default function Image({ src, alt='', fill, priority, className='', style={}, ...rest }) {
  const s = typeof src === 'string' ? src : (src?.src || '');
  const st = fill ? { position:'absolute', inset:0, width:'100%', height:'100%', objectFit: style.objectFit || 'cover', ...style } : style;
  return <img src={s} alt={alt} className={className} style={st} loading={priority?'eager':'lazy'} {...rest} />;
}
