class Saham {
    constructor(kode, harga) {
        this.kode = kode;
        this.harga = harga;
        this.observers = [];
    }

    subscribe(observer) {
       
        if (!this.observers.includes(observer)) {
            this.observers.push(observer);
        }
    }

    unsubscribe(observer) {
        
        const index = this.observers.indexOf(observer);

        if (index !== -1) {
            this.observers.splice(index, 1);
        }
    }

    ubahHarga(hargaBaru) {
        
        const hargaLama = this.harga;

    
        this.harga = hargaBaru;

    
        this.observers.forEach(observer => {
            observer.update(this.kode, hargaLama, hargaBaru);
        });
    }
}

class Investor {
    constructor(nama, batas) {
        this.nama = nama;
        this.batas = batas;
    }

    update(kode, lama, baru) {
        
        const selisih = Math.abs(baru - lama);

        
        if (selisih >= this.batas) {
            const keterangan = baru > lama ? "naik" : "turun";

            console.log(
                `${this.nama}: ${kode} ${lama} -> ${baru} (${keterangan})`
            );
        }
    }
}

const bbca = new Saham("BBCA", 9000);
const andi = new Investor("Andi", 100);
const budi = new Investor("Budi", 500);

bbca.subscribe(andi);
bbca.subscribe(budi);
bbca.subscribe(andi); 

bbca.ubahHarga(9200);
bbca.ubahHarga(8500);
bbca.unsubscribe(andi);
bbca.ubahHarga(9100);

console.log("Jumlah observer:", bbca.observers.length);