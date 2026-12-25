# st.sh out t...  : stills in 3 parallel jobs
O=$1;shift;rm -rf $O;mkdir $O;T=("$@");n=${#T[@]};P=()
for j in 0 1 2;do S=();for((i=j*n/3;i<(j+1)*n/3;i++));do S+=(${T[i]});done;(VW=1080 VH=1080 DPR=1 NODE_PATH=$(npm root -g) node ../../.claude/skills/thai-product-clip/scripts/render.js "$PWD/index.html$H" stills $O/p$j ${S[@]} >$O/l$j 2>&1)&done;wait
