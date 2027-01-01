for w in 0 1 2 3; do node re16.js $w 4 ws.txt w & done; wait; ls w | wc -l
