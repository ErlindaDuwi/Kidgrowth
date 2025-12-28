import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class QuizPage extends StatefulWidget {
  const QuizPage({super.key});

  @override
  State<QuizPage> createState() => _QuizPageState();
}

class _QuizPageState extends State<QuizPage> {
  final List<String> questions = [
    "Apakah Anda selalu memantau stimulasi tumbuh kembang anak?",
    "Seberapa sering Anda memberi kesempatan anak bermain dan bereksplorasi setiap hari?",
    "Apakah Anda mengajak anak melakukan aktivitas motorik kasar (lari, lompat, memanjat)?",
    "Apakah Anda memahami bahwa stimulasi harus dilakukan secara rutin dan berkelanjutan?",
    "Anggota keluarga saya ikut serta dalam memberikan stimulasi pada anak?",
    "Apa hambatan utama Anda dalam memberikan stimulasi (waktu, pengetahuan, fasilitas, motivasi)?",
    "Apakah Anda menyesuaikan stimulasi dengan usia dan kemampuan anak?",
    "Apakah Anda pernah mengikuti pelatihan atau penyuluhan tentang stimulasi tumbuh kembang anak?",
    "Seberapa sering memantau perkembangan motorik anak secara berkala?",
    "Apakah Anda berkomitmen menjadikan stimulasi tumbuh kembang bagian dari rutinitas harian?",
  ];

  final List<String> options = [
    "Selalu",
    "Sering",
    "Kadang-kadang",
    "Tidak Pernah",
  ];

  Map<int, String> answers = {};
  bool isSubmitting = false;

  int userId = 0;
  final int umurAnak = 3;

  Map<String, dynamic>? latestResult;

  // =================== DATA USER ===================
  String username = "";
  String namaAnak = "";

  // =================== JWT ===================
  String token = ""; // JWT

  @override
  void initState() {
    super.initState();
    loadUserData().then((_) {
      fetchLatestResult();
    });
  }

  // =================== LOAD DATA USER DARI LOGIN ===================
  Future<void> loadUserData() async {
    SharedPreferences prefs = await SharedPreferences.getInstance();
    setState(() {
      userId = prefs.getInt("user_id") ?? 0;
      username = prefs.getString("username") ?? "";
      namaAnak = prefs.getString("nama_anak") ?? "";
      token = prefs.getString("token") ?? ""; // JWT
    });
  }

  // ==================== FETCH HASIL TERBARU ====================
  Future<void> fetchLatestResult() async {
    try {
      final response = await http.get(
        Uri.parse(
          "http://10.0.2.2:5000/api/questionnaire/mobile/latest?user_id=$userId",
        ),
        headers: {
          "Authorization": "Bearer $token", // JWT
        },
      );

      if (response.statusCode == 200) {
        setState(() {
          latestResult = jsonDecode(response.body);
        });
      } else {
        setState(() {
          latestResult = null;
        });
      }
    } catch (e) {
      setState(() {
        latestResult = null;
      });
    }
  }

  // ==================== TAMPILKAN DIALOG HASIL ====================
  void showResultDialog(Map<String, dynamic> result) {
    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        backgroundColor: const Color(0xFFF3FCE4),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
        ),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text(
              "Hasil Kuis Anda",
              style: TextStyle(
                fontWeight: FontWeight.bold,
                fontSize: 18,
              ),
            ),
            const SizedBox(height: 12),
            Text(
              "Nama Orang Tua: $username",
              style: const TextStyle(fontSize: 14),
            ),
            Text(
              "Nama Anak: $namaAnak",
              style: const TextStyle(fontSize: 14),
            ),
            Text(
              "Total Skor: ${result['total_skor']}",
              style: const TextStyle(fontSize: 14),
            ),
            Text(
              "Kategori: ${result['kategori']}",
              style: const TextStyle(fontSize: 14),
            ),
            const SizedBox(height: 20),
            Row(
              children: [
                Expanded(
                  child: ElevatedButton(
                    onPressed: () {
                      Navigator.pop(context);
                      setState(() {
                        answers.clear();
                      });
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF8BC34A),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                    ),
                    child: const Text("Ulangi Kuis"),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: ElevatedButton(
                    onPressed: () {
                      Navigator.pop(context);
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF8BC34A),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                    ),
                    child: const Text("← Kembali Ke Kuis"),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF3FCE4),
      appBar: AppBar(
        title: const Text("Kuis Tahapan Tumbuh Kembang Anak"),
        backgroundColor: const Color(0xFF8BC34A),
        centerTitle: true,
        elevation: 0,
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            if (latestResult != null)
              Card(
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(20),
                ),
                color: const Color(0xFFF0F4D8),
                margin: const EdgeInsets.only(bottom: 20),
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        "Hasil Kuis Terbaru",
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Text("Nama Orang Tua: $username"),
                      Text("Nama Anak: $namaAnak"),
                      Text("Total Skor: ${latestResult!['total_skor']}"),
                      Text("Kategori: ${latestResult!['kategori']}"),
                    ],
                  ),
                ),
              ),
            Expanded(
              child: ListView.builder(
                itemCount: questions.length,
                itemBuilder: (context, index) {
                  return Card(
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(20),
                    ),
                    elevation: 2,
                    margin: const EdgeInsets.only(bottom: 20),
                    child: Padding(
                      padding: const EdgeInsets.all(16),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            "${index + 1}. ${questions[index]}",
                            style: const TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          const SizedBox(height: 10),
                          Column(
                            children: options.map((opt) {
                              return RadioListTile(
                                title: Text(opt),
                                value: opt,
                                groupValue: answers[index],
                                onChanged: (value) {
                                  setState(() {
                                    answers[index] = value.toString();
                                  });
                                },
                              );
                            }).toList(),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
      bottomNavigationBar: Padding(
        padding: const EdgeInsets.all(16.0),
        child: ElevatedButton(
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFF8BC34A),
            padding: const EdgeInsets.symmetric(vertical: 14),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
            ),
          ),
          onPressed: isSubmitting
              ? null
              : () async {
                  if (answers.length < questions.length) {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(
                        content: Text(
                          "Silakan jawab semua pertanyaan terlebih dahulu.",
                        ),
                        backgroundColor: Colors.red,
                      ),
                    );
                    return;
                  }

                  setState(() {
                    isSubmitting = true;
                  });

                  final List<String> jawabanList =
                      List.generate(questions.length, (index) => answers[index]!);

                  try {
                    final response = await http.post(
                      Uri.parse(
                        "http://172.20.10.3:5000/api/questionnaire/mobile/submit",
                      ),
                      headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer $token", // JWT
                      },
                      body: jsonEncode({
                        "user_id": userId,
                        "umur_anak": umurAnak,
                        "jawaban": jawabanList,
                      }),
                    );

                    setState(() {
                      isSubmitting = false;
                    });

                    if (response.statusCode == 201) {
                      final data = jsonDecode(response.body);
                      setState(() {
                        latestResult = data;
                      });
                      showResultDialog(data);
                    } else {
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(
                          content: Text("Gagal submit kuis: ${response.body}"),
                          backgroundColor: Colors.red,
                        ),
                      );
                    }
                  } catch (e) {
                    setState(() {
                      isSubmitting = false;
                    });
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(
                        content: Text("Error submit kuis: $e"),
                        backgroundColor: Colors.red,
                      ),
                    );
                  }
                },
          child: Text(
            isSubmitting ? "Submitting..." : "Submit",
            style: const TextStyle(fontSize: 18, color: Colors.white),
          ),
        ),
      ),
    );
  }
}
