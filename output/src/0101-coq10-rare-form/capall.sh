for d in A B; do seq 0 15 | xargs -P4 -I{} sh -c 'a=$(({}*132)); b=$((a+132)); node cap.js '$d' $a $b'; ls $d | wc -l; done
