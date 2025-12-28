import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

const Color primaryGreen = Color(0xFF8BC34A);
const Color backArrowGreen = Color(0xFF0F620C);

class DetailAktivitasPage extends StatefulWidget {
  final int id;

  const DetailAktivitasPage({super.key, required this.id});

  @override
  State<DetailAktivitasPage> createState() => _DetailAktivitasPageState();
}

class _DetailAktivitasPageState extends State<DetailAktivitasPage> {
  Map<String, dynamic>? data;
  bool loading = true;

  @override
  void initState() {
    super.initState();
    fetchDetail();
  }

  Future<void> fetchDetail() async {
    final res = await http.get(
      Uri.parse(
        "http://172.20.10.3:5000/api/aktivitas/mobile/aktivitas/${widget.id}",
      ),
    );

    if (res.statusCode == 200) {
      setState(() {
        data = jsonDecode(res.body);
        loading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (loading) {
      return const Scaffold(
        body: Center(child: CircularProgressIndicator()),
      );
    }

    return Scaffold(
      appBar: AppBar(
        backgroundColor: const Color.fromRGBO(139, 195, 74, 1),
        iconTheme: const IconThemeData(color: backArrowGreen),
        title: const Text(
          "Detail Aktivitas",
          style: TextStyle(color: Color.fromARGB(255, 0, 0, 0)),
        ),
      ),
      body: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Text(
                data!['judul'],
                textAlign: TextAlign.center,
                style: const TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                  color: primaryGreen,
                ),
              ),
              const SizedBox(height: 20),
              Text(
                data!['deskripsi'],
                textAlign: TextAlign.justify,
                style: const TextStyle(
                  fontSize: 16,
                  height: 1.5,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
