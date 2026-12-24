# fanussoft SEO kayıtları

SEO işleri `C:\Users\yusuf\Projeler\seo-sistemi` sistemiyle yürür (sektör: hizmet/ajans, denetim türü `kurumsal`).
Plan ve gerekçeler [docs/seo.md](../docs/seo.md); bu klasör sistemin istediği kayıtları tutar.

| Dosya                                    | Ne                                                                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [tanisma-formu.md](tanisma-formu.md)     | İşin ve hesapların durumu; boş satırlar Yusuf'a sorulacak                                               |
| [kontrol-listesi.md](kontrol-listesi.md) | Sistemin kontrol listesi, fanussoft için işaretli                                                       |
| [olcum-tablosu.md](olcum-tablosu.md)     | Haftalık ölçüm ve değişiklik günlüğü                                                                    |
| `raporlar/`                              | Denetim raporları (md + json); `-once` paketten önceki hâl; aylık denetim bir öncekiyle karşılaştırılır |

Aylık denetim (fanus klasöründen):

```bash
node C:/Users/yusuf/Projeler/seo-sistemi/araclar/denetim.mjs https://fanussoft.com --tur kurumsal --cikti seo/raporlar --onceki seo/raporlar/<geçen ay>.json
```

Kural (sistemin 17. bölümü): SEO değişiklikleri toplanır, tek pakette yayına alınır, sonra bir ay dokunulmaz; yoksa neyin
işe yaradığı anlaşılmaz. Hata düzeltmesi bu kuralın dışındadır.
