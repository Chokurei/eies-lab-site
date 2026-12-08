// Spaces page: silent preview loops (video[data-sp-loop]) over their poster. Loaded and played only while on screen;
// reduced motion and data-saver keep the poster.
( () => {
	const save = navigator.connection && navigator.connection.saveData;
	if ( save || ! window.matchMedia( '(prefers-reduced-motion: no-preference)' ).matches ) return;
	const videos = document.querySelectorAll( 'video[data-sp-loop]' );
	if ( ! videos.length || ! ( 'IntersectionObserver' in window ) ) return;
	const io = new IntersectionObserver( ( entries ) => {
		for ( const { target: v, isIntersecting } of entries ) {
			if ( ! isIntersecting ) { v.pause(); continue; }
			if ( ! v.src ) v.src = v.dataset.src;
			v.play().catch( () => {} );
		}
	}, { rootMargin: '200px 0px' } );
	for ( const v of videos ) {
		v.addEventListener( 'playing', () => v.classList.add( 'is-playing' ), { once: true } );
		io.observe( v );
	}
} )();
