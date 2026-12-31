import cv2,numpy as np,sys
U=sys.argv[1]+'/'
def warp(f,q,w,h,out,r=0,sh=1.4):
    a=cv2.imread(U+f); s=np.float32(q); M=cv2.getPerspectiveTransform(s,np.float32([[0,0],[w,0],[w,h],[0,h]]))
    p=cv2.warpPerspective(a,M,(w,h),flags=cv2.INTER_CUBIC); b=cv2.GaussianBlur(p,(0,0),3); p=cv2.addWeighted(p,sh,b,1-sh,0)
    m=np.zeros((h*2,w*2),'uint8'); R=r*2 or 1
    cv2.rectangle(m,(R,0),(w*2-R,h*2),255,-1); cv2.rectangle(m,(0,R),(w*2,h*2-R),255,-1)
    for x in(R,w*2-R):
        for y in(R,h*2-R): cv2.circle(m,(x,y),R,255,-1)
    m=cv2.resize(m,(w,h),interpolation=cv2.INTER_AREA); cv2.imwrite(out,np.dstack([p,m]))
warp('3ebd1056-image.jpg',[[230,71],[666,94],[665,1088],[200,1086]],900,2050,'box.png',8)
warp('67397050-image.jpg',[[421,396],[717,367],[809,997],[461,1011]],900,1720,'blister.png',46)
warp('6d18f318-image.jpg',[[113,186],[582,190],[574,1188],[115,1186]],1000,2140,'backbox.png',4)
warp('d9f029f6-image.jpg',[[196,68],[643,68],[640,1125],[150,1105]],1100,2350,'backbox2.png',4)
