q(){ while [ $# -gt 0 ]; do node shoot60.js i20.html $1 $2 $3; shift 3; done; }
q A 0 480 B 1430 1910 & q A 480 960 B 960 1430 & q A 960 1430 B 480 960 & q A 1430 1910 B 0 480 & wait; ls f60 | wc -l
