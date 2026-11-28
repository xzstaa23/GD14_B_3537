class Pembayaran {
    constructor(metode, biaya) {
        this.metode = metode;
        this.biaya = biaya;
    }

    bayar(jumlah) {
        const total = jumlah + this.biaya;

        const rupiah = (angka) =>
            "Rp" + angka.toLocaleString("id-ID");

        console.log(
            `Bayar via ${this.metode}: ${rupiah(jumlah)} + biaya ${rupiah(this.biaya)} = ${rupiah(total)}`
        );

        return total;
    }
}

class Tunai extends Pembayaran {
    constructor() {
        super("Tunai", 0);
    }
}

class Transfer extends Pembayaran {
    constructor() {
        super("Transfer", 2500);
    }
}

class EWallet extends Pembayaran {
    constructor(provider) {
        super(`E-Wallet ${provider}`, 1000);
    }

    bayar(jumlah) {
        if (jumlah > 1000000) {
            throw new Error("Melebihi limit e-wallet");
        }

        // Jalankan pembayaran milik induk
        return super.bayar(jumlah);
    }
}

class PembayaranFactory {
    static buat(jenis, opsi = {}) {
        // Pilih metode pembayaran
        if (jenis === "tunai") {
            return new Tunai();
        }

        if (jenis === "transfer") {
            return new Transfer();
        }

        if (jenis === "ewallet") {
            const provider = opsi.provider || "Umum";
            return new EWallet(provider);
        }

        // Jika jenis tidak dikenal
        throw new Error(
            `Metode pembayaran "${jenis}" tidak tersedia`
        );
    }
}

[
    ["tunai", 100000],
    ["transfer", 100000],
    ["ewallet", 250000, { provider: "GoPay" }]
].forEach(([jenis, jumlah, opsi]) => {
    console.log(
        "Total dibayar:",
        PembayaranFactory.buat(jenis, opsi).bayar(jumlah)
    );
});

try {
    PembayaranFactory.buat(
        "ewallet",
        { provider: "OVO" }
    ).bayar(2000000);
} catch (e) {
    console.log("Error:", e.message);
}

try {
    PembayaranFactory.buat("kredit").bayar(1000);
} catch (e) {
    console.log("Error:", e.message);
}