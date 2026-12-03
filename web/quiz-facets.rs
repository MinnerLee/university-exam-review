//! Build-time counts for the custom-question library and its choice-only quizzes.
//! The JavaScript builder sends only the metadata columns, without rendered math.
use std::collections::BTreeMap;
use std::env;
use std::io::{self, BufRead, ErrorKind};

type Counts = BTreeMap<String, usize>;

#[derive(Default)]
struct Facets {
    total: usize,
    levels: [usize; 3],
    choice_levels: [usize; 3],
    kinds: Counts,
    topics: Counts,
}

fn slug(value: &str) -> bool {
    !value.is_empty()
        && value
            .bytes()
            .all(|ch| ch.is_ascii_alphanumeric() || matches!(ch, b'-' | b'_'))
}

fn counts_json<'a>(counts: impl IntoIterator<Item = (&'a str, usize)>) -> String {
    let fields: Vec<_> = counts
        .into_iter()
        .map(|(key, count)| format!(r#""{key}":{count}"#))
        .collect();
    format!("{{{}}}", fields.join(","))
}

impl Facets {
    fn add(&mut self, topic: &str, kind: &str, level: &str) -> Result<(), &'static str> {
        if !slug(topic) || !matches!(kind, "choice" | "fill" | "written" | "proof") {
            return Err("unknown question kind or invalid topic ID");
        }
        let level = match level {
            "1" => 0,
            "2" => 1,
            "3" => 2,
            _ => return Err("expected difficulty 1, 2, or 3"),
        };
        self.total += 1;
        self.levels[level] += 1;
        if kind == "choice" {
            self.choice_levels[level] += 1;
        }
        *self.kinds.entry(kind.to_owned()).or_default() += 1;
        *self.topics.entry(topic.to_owned()).or_default() += 1;
        Ok(())
    }

    fn json(&self) -> String {
        let levels = counts_json(["1", "2", "3"].into_iter().zip(self.levels));
        let choice = counts_json(["1", "2", "3"].into_iter().zip(self.choice_levels));
        let kinds = counts_json(self.kinds.iter().map(|(key, count)| (key.as_str(), *count)));
        let topics = counts_json(
            self.topics
                .iter()
                .map(|(key, count)| (key.as_str(), *count)),
        );
        format!(
            r#"{{"total":{},"levels":{levels},"choiceLevels":{choice},"kinds":{kinds},"topics":{topics}}}"#,
            self.total
        )
    }
}

fn main() -> io::Result<()> {
    let mut subjects = BTreeMap::new();
    for id in env::args().skip(1) {
        if !slug(&id) || subjects.insert(id, Facets::default()).is_some() {
            return Err(io::Error::new(
                ErrorKind::InvalidInput,
                "invalid subject ID",
            ));
        }
    }
    for (index, line) in io::stdin().lock().lines().enumerate() {
        let line = line?;
        let columns: Vec<_> = line.split('\t').collect();
        let result = match columns.as_slice() {
            [subject, topic, kind, level] => subjects
                .get_mut(*subject)
                .ok_or("unknown subject")
                .and_then(|facets| facets.add(topic, kind, level)),
            _ => Err("expected four columns"),
        };
        if let Err(reason) = result {
            return Err(io::Error::new(
                ErrorKind::InvalidData,
                format!("row {} ({line}): {reason}", index + 1),
            ));
        }
    }
    let entries: Vec<_> = subjects
        .iter()
        .map(|(id, facets)| format!(r#""{id}":{}"#, facets.json()))
        .collect();
    println!("{{{}}}", entries.join(","));
    Ok(())
}
