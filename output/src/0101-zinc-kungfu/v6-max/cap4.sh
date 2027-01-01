seq 0 11 | xargs -P4 -I{} sh -c 'a=$(({}*160)); b=$((a+160)); [ $b -gt 1910 ] && b=1910; node cap.js $a $b'
ls f | wc -l
