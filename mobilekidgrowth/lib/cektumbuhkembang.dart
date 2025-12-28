import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

class CekTumbuhKembangPage extends StatefulWidget {
  const CekTumbuhKembangPage({super.key});

  @override
  State<CekTumbuhKembangPage> createState() => _CekTumbuhKembangPageState();
}

class _CekTumbuhKembangPageState extends State<CekTumbuhKembangPage> {
  // ================= CONTROLLER =================
  final TextEditingController namaCtrl = TextEditingController();
  final TextEditingController tanggalCtrl = TextEditingController();
  final TextEditingController bbCtrl = TextEditingController();
  final TextEditingController tbCtrl = TextEditingController();
  final TextEditingController lkCtrl = TextEditingController();

  String? gender;
  bool loading = false;
  Map<String, dynamic>? hasil;

  // ================= SUBMIT API =================
  Future<void> submitData() async {
    if (gender == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text("Pilih jenis kelamin")),
      );
      return;
    }

    setState(() => loading = true);

    final payload = {
      "nama_anak": namaCtrl.text,
      "jenis_kelamin": gender == "Laki-laki" ? "L" : "P",
      "tanggal_lahir": tanggalCtrl.text,
      "berat_badan": double.parse(bbCtrl.text),
      "tinggi_badan": double.parse(tbCtrl.text),
      "lingkar_kepala": double.parse(lkCtrl.text),
    };

    try {
      final response = await http.post(
        Uri.parse("http://172.20.10.3:5000/api/cektumbuh/"),
        headers: {"Content-Type": "application/json"},
        body: jsonEncode(payload),
      );

      final res = jsonDecode(response.body);

      if (response.statusCode == 201 || response.statusCode == 200) {
        setState(() {
          hasil = res["data"];
        });

        showResultDialog();
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(res["message"] ?? "Gagal")),
        );
      }
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text("Gagal terhubung ke server")),
      );
    } finally {
      setState(() => loading = false);
    }
  }

  // ================= POPUP HASIL =================
  void showResultDialog() {
    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
        ),
        title: const Text("Hasil Cek Tumbuh Kembang"),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text("Nama Anak: ${hasil!["nama_anak"]}"),
            const SizedBox(height: 6),

            // ✅ PAKAI umur_text
            Text("Umur: ${hasil!["umur_text"]}"),
            const SizedBox(height: 6),

            Text("Status Tinggi: ${hasil!["status_tinggi"]}"),
            Text("Status Gizi: ${hasil!["status_gizi"]}"),
            const SizedBox(height: 10),
            Text(
              "💡 Saran:\n${hasil!["saran"]}",
              style: const TextStyle(fontSize: 13),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text("Tutup"),
          ),
        ],
      ),
    );
  }

  // ================= UI =================
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF3FCE4),
      appBar: AppBar(
        backgroundColor: const Color(0xFF8BC34A),
        title: const Text("Cek Tumbuh Kembang"),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(18),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              inputField("Nama Anak", namaCtrl),
              genderPicker(),
              inputField("Tanggal Lahir (yyyy-mm-dd)", tanggalCtrl),
              Row(
                children: [
                  Expanded(child: inputField("Berat (Kg)", bbCtrl)),
                  const SizedBox(width: 10),
                  Expanded(child: inputField("Tinggi (Cm)", tbCtrl)),
                ],
              ),
              inputField("Lingkar Kepala (Cm)", lkCtrl),
              const SizedBox(height: 25),
              Center(
                child: ElevatedButton(
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF8BC34A),
                    padding: const EdgeInsets.symmetric(
                        horizontal: 50, vertical: 12),
                  ),
                  onPressed: loading ? null : submitData,
                  child: Text(
                    loading ? "Menghitung..." : "Lihat Hasil",
                    style: const TextStyle(color: Colors.white),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  // ================= WIDGET HELPER =================
  Widget inputField(String label, TextEditingController ctrl) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 15),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: const TextStyle(fontWeight: FontWeight.w600)),
          const SizedBox(height: 6),
          TextField(
            controller: ctrl,
            keyboardType: TextInputType.text,
            decoration: InputDecoration(
              filled: true,
              fillColor: Colors.grey[200],
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(12),
                borderSide: BorderSide.none,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget genderPicker() {
    return Padding(
      padding: const EdgeInsets.only(bottom: 20),
      child: Row(
        children: ["Laki-laki", "Perempuan"].map((g) {
          final active = gender == g;
          return Expanded(
            child: GestureDetector(
              onTap: () => setState(() => gender = g),
              child: Container(
                margin: const EdgeInsets.only(right: 10),
                padding: const EdgeInsets.symmetric(vertical: 10),
                decoration: BoxDecoration(
                  color: active ? const Color(0xFF8BC34A) : Colors.grey[200],
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Center(
                  child: Text(
                    g,
                    style: TextStyle(
                      color: active ? Colors.white : Colors.black,
                    ),
                  ),
                ),
              ),
            ),
          );
        }).toList(),
      ),
    );
  }
}
