import hashlib
h=lambda f:hashlib.md5(open(f,'rb').read()).digest()
A=[n for n in range(955) if h(f'fr/A_{n}.jpg')!=h(f'fr/B_{n}.jpg')];D=[n for n in range(69) if h(f'fr/DA_{n}.jpg')!=h(f'fr/DB_{n}.jpg')]
S=[n for n in range(69) if h(f'fr/A_{n}.jpg')==h(f'fr/DA_{n}.jpg')]
print('mismatch main',len(A),A);print('mismatch door',len(D),D);print('door==cal from',S[:3],len(S))
