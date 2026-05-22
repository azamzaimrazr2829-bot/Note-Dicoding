import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // [Basic] Mengelola nilai title dan body sebagai controlled component
      title: '',
      body: '',
      // [Advanced] Menampung pesan error validasi form
      errorMessage: ''
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const { value } = event.target;
    // [Skilled] Batasi judul maksimal 50 karakter
    if (value.length <= 50) {
      this.setState({
        title: value
      });
    }
  }

  onBodyChangeEventHandler(event) {
    // [Basic] Update state body agar textarea menjadi controlled component
    this.setState({
      body: event.target.value,
      // Bersihkan error message secara real-time saat user mulai mengetik lagi
      errorMessage: event.target.value.length >= 10 ? '' : this.state.errorMessage
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    const { title, body } = this.state;

    // [Advanced] Tolak submit ketika body kurang dari 10 karakter dan tampilkan pesan error
    if (body.length < 10) {
      this.setState({
        errorMessage: 'Isi catatan minimal harus 10 karakter'
      });
      return;
    }

    // [Basic] Panggil fungsi addNote dari props jika validasi sukses
    this.props.addNote({ title, body });

    // Reset form setelah berhasil menambahkan catatan
    this.setState({
      title: '',
      body: '',
      errorMessage: ''
    });
  }

  render() {
    // [Skilled] Hitung sisa karakter dengan batas limit maksimal 50 karakter
    const remainingChars = 50 - this.state.title.length;

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {/* [Advanced] Tampilkan pesan error jika isi catatan kurang dari 10 karakter */}
        {this.state.errorMessage && (
          <p className="note-input__feedback--error">
            {this.state.errorMessage}
          </p>
        )}

        <form
          onSubmit={this.onSubmitEventHandler}
          data-testid="note-input-form"
        >
          {/* [Skilled] Tampilkan sisa karakter secara dinamis */}
          <p
            className={`note-input__title__char-limit ${remainingChars < 10 ? 'note-input__title__char-limit--warn' : ''}`}
            data-testid="note-input-title-remaining"
          >
            Sisa karakter: {remainingChars}
          </p>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;