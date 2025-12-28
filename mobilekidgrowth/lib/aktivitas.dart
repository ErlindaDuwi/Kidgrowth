import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'detail_aktivitas.dart';

const Color primaryGreen = Color(0xFF8BC34A);
const Color backgroundCream = Color(0xFFFFFAEC);
const Color backArrowGreen = Color(0xFF0F620C);

class AktivitasPage extends StatefulWidget {
  const AktivitasPage({super.key});

  @override
  State<AktivitasPage> createState() => _AktivitasPageState();
}

class _AktivitasPageState extends State<AktivitasPage> {
  List aktivitas = [];
  bool loading = true;
  String? error;

  @override
  void initState() {
    super.initState();
    fetchAktivitas();
  }

  Future<void> fetchAktivitas() async {
    try {
      final res = await http.get(
        Uri.parse("http://172.20.10.3:5000/api/aktivitas/mobile/aktivitas"),
      );

      if (res.statusCode == 200) {
        setState(() {
          aktivitas = jsonDecode(res.body);
          loading = false;
        });
      } else {
        setState(() {
          error = "Data aktivitas gagal dimuat";
          loading = false;
        });
      }
    } catch (e) {
      setState(() {
        error = "Tidak dapat terhubung ke server";
        loading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: backgroundCream,
      appBar: AppBar(
        backgroundColor: primaryGreen,
        title: const Text(
          "Aktivitas Harian",
          style: TextStyle(color: Colors.black), // HITAM
        ),
        iconTheme: const IconThemeData(color: backArrowGreen),
      ),
      body: SingleChildScrollView(
        child: Column(
          children: [
            // ================= HEADER =================
            Container(
              padding: const EdgeInsets.all(20),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: const [
                        Text(
                          "Aktivitas Harian",
                          style: TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.bold,
                            color: backArrowGreen, // HIJAU
                          ),
                        ),
                        Text(
                          "Si Kecil",
                          style: TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.bold,
                            color: backArrowGreen, // HIJAU
                          ),
                        ),
                        SizedBox(height: 10),
                        Text(
                          "Rekomendasi aktivitas harian sesuai perkembangan si Kecil",
                        ),
                      ],
                    ),
                  ),
                  SizedBox(width: 12),
                  SizedBox(
                    width: 140,
                    child: Image.asset(
                      "assets/baby.png",
                      fit: BoxFit.contain,
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 20),

            // ================= LIST AKTIVITAS =================
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Column(
                children: [
                  if (loading)
                    const CircularProgressIndicator(color: primaryGreen),

                  if (!loading && error != null)
                    Text(
                      error!,
                      style: const TextStyle(color: Colors.red),
                    ),

                  if (!loading && error == null && aktivitas.isEmpty)
                    const Text("Data aktivitas belum tersedia"),

                  if (!loading && error == null)
                    GridView.builder(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      itemCount: aktivitas.length,
                      gridDelegate:
                          const SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: 2,
                        childAspectRatio: 0.68,
                        crossAxisSpacing: 12,
                        mainAxisSpacing: 12,
                      ),
                      itemBuilder: (context, index) {
                        final item = aktivitas[index];

                        return LayoutBuilder(
                          builder: (context, constraints) {
                            return Card(
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(14),
                              ),
                              elevation: 4,
                              child: Column(
                                children: [
                                  // ===== IMAGE =====
                                  ClipRRect(
                                    borderRadius:
                                        const BorderRadius.vertical(
                                      top: Radius.circular(14),
                                    ),
                                    child: Image.network(
                                      item['gambar'],
                                      height:
                                          constraints.maxHeight * 0.45,
                                      width: double.infinity,
                                      fit: BoxFit.cover,
                                      errorBuilder: (_, __, ___) {
                                        return Image.asset(
                                          "assets/default.png",
                                          height:
                                              constraints.maxHeight * 0.45,
                                          fit: BoxFit.cover,
                                        );
                                      },
                                    ),
                                  ),

                                  // ===== CONTENT =====
                                  Expanded(
                                    child: Padding(
                                      padding: const EdgeInsets.all(10),
                                      child: Column(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.start,
                                        children: [
                                          Text(
                                            item['judul'],
                                            maxLines: 2,
                                            overflow:
                                                TextOverflow.ellipsis,
                                            style: const TextStyle(
                                              fontWeight:
                                                  FontWeight.bold,
                                              color: backArrowGreen, // HIJAU
                                            ),
                                          ),

                                          const Spacer(),

                                          SizedBox(
                                            width: double.infinity,
                                            child: ElevatedButton(
                                              style: ElevatedButton
                                                  .styleFrom(
                                                backgroundColor:
                                                    primaryGreen,
                                                padding:
                                                    const EdgeInsets
                                                        .symmetric(
                                                            vertical:
                                                                10),
                                                shape:
                                                    RoundedRectangleBorder(
                                                  borderRadius:
                                                      BorderRadius
                                                          .circular(8),
                                                ),
                                              ),
                                              onPressed: () {
                                                Navigator.push(
                                                  context,
                                                  MaterialPageRoute(
                                                    builder: (_) =>
                                                        DetailAktivitasPage(
                                                      id: item['id'],
                                                    ),
                                                  ),
                                                );
                                              },
                                              child: const Text(
                                                "Lihat Detail",
                                                style: TextStyle(
                                                    color:
                                                        Colors.white),
                                              ),
                                            ),
                                          ),
                                        ],
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            );
                          },
                        );
                      },
                    ),
                ],
              ),
            ),

            const SizedBox(height: 30),

            // ================= TAHAPAN PERKEMBANGAN =================
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Align(
                alignment: Alignment.centerLeft,
                child: Text(
                  "Tahapan Perkembangan",
                  style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.bold,
                    color: backArrowGreen,
                  ),
                ),
              ),
            ),

            const SizedBox(height: 16),

            SizedBox(
              height: 120,
              child: ListView(
                scrollDirection: Axis.horizontal,
                padding:
                    const EdgeInsets.symmetric(horizontal: 16),
                children: const [
                  TahapanItem(
                    image: "assets/berguling.png",
                    title: "Berguling",
                    age: "3–4 Bulan",
                  ),
                  TahapanItem(
                    image: "assets/merangkak.png",
                    title: "Merangkak",
                    age: "7–9 Bulan",
                  ),
                  TahapanItem(
                    image: "assets/duduk.png",
                    title: "Duduk",
                    age: "8–10 Bulan",
                  ),
                  TahapanItem(
                    image: "assets/berjalan.png",
                    title: "Berjalan",
                    age: "12–14 Bulan",
                  ),
                ],
              ),
            ),

            const SizedBox(height: 30),
          ],
        ),
      ),
    );
  }
}

// ================= TAHAPAN ITEM =================
class TahapanItem extends StatelessWidget {
  final String image;
  final String title;
  final String age;

  const TahapanItem({
    super.key,
    required this.image,
    required this.title,
    required this.age,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 110,
      margin: const EdgeInsets.only(right: 12),
      child: Column(
        children: [
          Image.asset(image, height: 60),
          const SizedBox(height: 6),
          Text(
            title,
            style: const TextStyle(
              fontWeight: FontWeight.bold,
              color: backArrowGreen,
            ),
          ),
          Text(age, style: const TextStyle(fontSize: 12)),
        ],
      ),
    );
  }
}
