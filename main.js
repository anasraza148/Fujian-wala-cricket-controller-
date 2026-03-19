<script>
    function updateOverlay() {
        const rawData = localStorage.getItem('cricketScore');
        if (rawData) {
            const data = JSON.parse(rawData);
            
            // Teams & Main Score
            document.getElementById('t1-name').innerText = data.t1;
            document.getElementById('t2-name').innerText = data.t2;
            document.getElementById('total-score').innerText = data.totalRuns + "/" + data.wickets;
            document.getElementById('overs-count').innerText = data.overs;
            
            // Batsmen
            document.getElementById('bat1-name').innerText = data.b1n.toUpperCase();
            document.getElementById('bat1-runs').innerText = data.b1r;
            document.getElementById('bat1-balls').innerText = data.b1b;
            
            document.getElementById('bat2-name').innerText = data.b2n.toUpperCase();
            document.getElementById('bat2-runs').innerText = data.b2r;
            document.getElementById('bat2-balls').innerText = data.b2b;

            // Bowler
            document.getElementById('bowl-name').innerText = data.bowlName.toUpperCase();
            document.getElementById('b-runs').innerText = data.bowlRuns;
            document.getElementById('b-wkts').innerText = data.bowlWkts;
            document.getElementById('b-overs').innerText = data.bowlOvs;

            // Recent Balls
            const ballContainer = document.getElementById('over-balls');
            ballContainer.innerHTML = '';
            data.recentBalls.forEach(b => {
                const span = document.createElement('span');
                span.innerText = b;
                if(b == '6' || b == 'W') span.className = 'six';
                ballContainer.appendChild(span);
            });
        }
    }
    setInterval(updateOverlay, 300);
</script>
