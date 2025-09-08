// Определить, правильно ли вложены скобки

function stringsInMaxDepth(s) {
    let maxBalance = 0;
    let currBalance = 0;
    let stopIdx = 0;
    let res = [];

    for (let i=0; i < s.length; i++) {
        if (s[i] === '(') {
            currBalance+=1;
            stopIdx = i + 1;
        }

        if (s[i] === ')') {
            if (currBalance > maxBalance) {
                let txt = s.slice(stopIdx, i);
                while (res.length > 0) {
                    res.pop()
                }
                res.push(txt)
            }
            if (currBalance === maxBalance) {
                let txt = s.slice(stopIdx, i);
                res.push(txt)
            }

            maxBalance = Math.max(maxBalance, currBalance);
            currBalance-=1;
        }
    }
    return res.length ? res:[s];

}

console.log(stringsInMaxDepth("AA(XX((YY))(U))")) //["YY"]
console.log(stringsInMaxDepth("((AAX(AB)(UP)F(Z))(HH))")) // ['AB', 'UP', 'Z']
console.log(stringsInMaxDepth("AAA")) // ["AAA"]
console.log(stringsInMaxDepth("FB(TAIHJK(NZZCGDZXKF(SYMBLACQ)SBJMRFM)PRTRX(JCLYCOXIMOKGGIE)MWIOIJDCLXDSQFHK)WLVYSMNNHIGKR(MOIZLOT(RWMAVXSJQROHJ(GZURPPOQJVMYCE(VCPXSHXQ)LETIEWE(CBC)AAHEEO)NZHIGXBSJATXV)BSBYCMKFFAFZIK(KECNRQ)PIIQZGIDMLNQRQS)VGXXBYD"))
//  ['VCPXSHXQ', 'CBC']
console.log(stringsInMaxDepth("")) // [""]
